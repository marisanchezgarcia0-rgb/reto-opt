import { ApiEndpointSpec, EndpointCategory } from '../data/presentationData';

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(totalSlides - 1, Math.floor(index)));
}

export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex + 1, totalSlides);
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  return clampSlideIndex(currentIndex - 1, totalSlides);
}

export function filterApiEndpoints(
  endpoints: ApiEndpointSpec[],
  category: EndpointCategory
): ApiEndpointSpec[] {
  if (category === 'todos') {
    return endpoints;
  }
  return endpoints.filter((endpoint) => endpoint.category === category);
}

export interface TotpWindowInfo {
  timeStep: number;
  secondsRemaining: number;
  code: string;
}

/**
 * Deterministic 6-digit RFC 6238-style visual demonstration generator
 * derived from the 30-second UTC time step and account label.
 */
export function computeTotpWindow(epochMs: number, seedLabel = 'sovereign-totp'): TotpWindowInfo {
  const periodSec = 30;
  const totalSeconds = Math.floor(epochMs / 1000);
  const timeStep = Math.floor(totalSeconds / periodSec);
  const secondsIntoStep = totalSeconds % periodSec;
  const secondsRemaining = periodSec - secondsIntoStep;

  let hash = 2166136261 >>> 0;
  const input = `${seedLabel}:${timeStep}`;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 2246822507) >>> 0;
  hash ^= hash >>> 13;

  const numericCode = (hash >>> 0) % 1000000;
  const code = String(numericCode).padStart(6, '0');

  return { timeStep, secondsRemaining, code };
}

export function formatTotpCode(code: string): string {
  const digits = code.replace(/\D/g, '').slice(0, 6);
  if (digits.length <= 3) return digits;
  return `${digits.slice(0, 3)} ${digits.slice(3)}`;
}

export interface AcceptanceSimulatorState {
  vaultCreated: boolean;
  pinLength: number | null;
  enrolled: boolean;
  enrolledUri: string | null;
  verifiedOnce: boolean;
  usedCodeWindowKey: string | null;
  issuedJwtPreview: string | null;
  antiReplayVerified: boolean;
  invalidAttempts: number;
  lockedOut: boolean;
  offlineMode: boolean;
  offlineVerified: boolean;
  lastStatusCode: number | null;
  lastMessage: string;
}

export function createInitialSimulatorState(): AcceptanceSimulatorState {
  return {
    vaultCreated: false,
    pinLength: null,
    enrolled: false,
    enrolledUri: null,
    verifiedOnce: false,
    usedCodeWindowKey: null,
    issuedJwtPreview: null,
    antiReplayVerified: false,
    invalidAttempts: 0,
    lockedOut: false,
    offlineMode: false,
    offlineVerified: false,
    lastStatusCode: null,
    lastMessage: 'Inicie el flujo creando un PIN numérico de 6 a 12 dígitos para la bóveda local.',
  };
}

export function validatePin(pin: string): { valid: boolean; error?: string } {
  const trimmed = pin.trim();
  if (!/^\d+$/.test(trimmed)) {
    return { valid: false, error: 'El PIN debe contener únicamente dígitos numéricos.' };
  }
  if (trimmed.length < 6 || trimmed.length > 12) {
    return { valid: false, error: 'El PIN debe tener entre 6 y 12 dígitos.' };
  }
  return { valid: true };
}

export function submitVaultPin(
  state: AcceptanceSimulatorState,
  pin: string
): { state: AcceptanceSimulatorState; ok: boolean; error?: string } {
  const validation = validatePin(pin);
  if (!validation.valid) {
    return {
      state: {
        ...state,
        lastMessage: validation.error ?? 'PIN inválido.',
      },
      ok: false,
      error: validation.error,
    };
  }

  return {
    ok: true,
    state: {
      ...state,
      vaultCreated: true,
      pinLength: pin.trim().length,
      lastStatusCode: 200,
      lastMessage:
        'Paso 1 validado: Bóveda IndexedDB inicializada con cifrado AES-256-GCM + PBKDF2-SHA256.',
    },
  };
}

export function enrollOtpAccount(
  state: AcceptanceSimulatorState,
  uri: string
): { state: AcceptanceSimulatorState; ok: boolean; error?: string } {
  if (!state.vaultCreated) {
    return {
      state,
      ok: false,
      error: 'Primero debe crear el PIN de la bóveda local (Paso 1).',
    };
  }

  const trimmed = uri.trim();
  if (!trimmed.startsWith('otpauth://totp/')) {
    return {
      state: {
        ...state,
        lastMessage: 'La URI debe comenzar con otpauth://totp/ para importar la semilla.',
      },
      ok: false,
      error: 'La URI debe comenzar con otpauth://totp/ para importar la semilla.',
    };
  }

  return {
    ok: true,
    state: {
      ...state,
      enrolled: true,
      enrolledUri: trimmed,
      lastStatusCode: 200,
      lastMessage:
        'Paso 2 validado: Semilla importada y cuenta activada; generación TOTP de 30 s operativa.',
    },
  };
}

export function verifyOtpSubmission(
  state: AcceptanceSimulatorState,
  submittedCode: string,
  expectedCode: string,
  timeStep: number
): AcceptanceSimulatorState {
  if (!state.enrolled) {
    return {
      ...state,
      lastStatusCode: 400,
      lastMessage: 'Debe completar el enrolamiento antes de invocar POST /v1/verify.',
    };
  }

  if (state.lockedOut) {
    return {
      ...state,
      lastStatusCode: 423,
      lastMessage: 'HTTP 423 Locked: Cuenta bloqueada temporalmente por política anti-fuerza bruta.',
    };
  }

  const normalized = submittedCode.replace(/\s+/g, '');
  const windowKey = `${timeStep}:${normalized}`;

  if (normalized === expectedCode) {
    if (state.usedCodeWindowKey === windowKey) {
      return {
        ...state,
        antiReplayVerified: true,
        lastStatusCode: 401,
        lastMessage:
          'Paso 4 validado: HTTP 401 Unauthorized — Código rechazado por control anti-replay en la misma ventana de 30 s.',
      };
    }

    return {
      ...state,
      verifiedOnce: true,
      usedCodeWindowKey: windowKey,
      invalidAttempts: 0,
      issuedJwtPreview: 'eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3VhcmlvX212cCIsImV4cCI6MzAwfQ.sig',
      lastStatusCode: 200,
      lastMessage:
        'Paso 3 validado: HTTP 200 OK — Código TOTP verificado y token JWT ES256 emitido (vigencia <= 5 min).',
    };
  }

  const nextAttempts = state.invalidAttempts + 1;
  if (nextAttempts >= 5) {
    return {
      ...state,
      invalidAttempts: nextAttempts,
      lockedOut: true,
      lastStatusCode: 423,
      lastMessage:
        'Paso 5 validado: HTTP 423 Locked — Bloqueo temporal activado tras 5 códigos inválidos consecutivos.',
    };
  }

  return {
    ...state,
    invalidAttempts: nextAttempts,
    lastStatusCode: 401,
    lastMessage: `HTTP 401 Unauthorized: Código inválido (intento fallido ${nextAttempts} de 5 antes de HTTP 423).`,
  };
}

export function setOfflineSimulation(
  state: AcceptanceSimulatorState,
  offline: boolean
): AcceptanceSimulatorState {
  if (!state.enrolled) {
    return {
      ...state,
      offlineMode: offline,
      lastStatusCode: null,
      lastMessage: offline
        ? 'Red desconectada. Complete el enrolamiento para verificar la generación offline.'
        : 'Conexión restablecida.',
    };
  }

  return {
    ...state,
    offlineMode: offline,
    offlineVerified: state.offlineVerified || offline,
    lastStatusCode: null,
    lastMessage: offline
      ? 'Paso 6 validado: Sin conexión a internet — la PWA continúa generando códigos TOTP desde IndexedDB.'
      : 'Conexión restablecida; generación local verificada previamente.',
  };
}

export function countCompletedCriteria(state: AcceptanceSimulatorState): number {
  let count = 0;
  if (state.vaultCreated) count += 1;
  if (state.enrolled) count += 1;
  if (state.verifiedOnce) count += 1;
  if (state.antiReplayVerified) count += 1;
  if (state.lockedOut) count += 1;
  if (state.offlineVerified) count += 1;
  return count;
}
