import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import {
  ACCEPTANCE_CRITERIA,
  DEPLOYMENT_MODES,
  PHASE_TWO_ITEMS,
} from '../../data/presentationData';
import {
  computeTotpWindow,
  countCompletedCriteria,
  createInitialSimulatorState,
  enrollOtpAccount,
  formatTotpCode,
  setOfflineSimulation,
  submitVaultPin,
  verifyOtpSubmission,
} from '../../utils/presentationLogic';

export function Slide07OrchestrationAndRun() {
  const [selectedOs, setSelectedOs] = useState<'unix' | 'windows'>('unix');
  const [copiedCommand, setCopiedCommand] = useState<boolean>(false);

  const osConfig = DEPLOYMENT_MODES.local.commands[selectedOs];

  const handleCopyCommand = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(osConfig.command);
      }
      setCopiedCommand(true);
      window.setTimeout(() => setCopiedCommand(false), 1800);
    } catch {
      setCopiedCommand(true);
      window.setTimeout(() => setCopiedCommand(false), 1800);
    }
  };

  return (
    <section aria-labelledby="slide-07-title" className="space-y-7">
      <header className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">07</span>
          <span aria-hidden="true">·</span>
          <span>Alcance Técnico · Componente E y Ejecución Local</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-slate-700">
            docker-compose.yml · Makefile · run.sh · run.bat · README.md
          </span>
        </div>
        <h2
          id="slide-07-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Orquestación en producción y arranque local sin Docker
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Dos modos de operación pensados para distintos momentos: evaluación ejecutiva inmediata en
          local y despliegue aislado en contenedores para entorno productivo.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <article className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-blue-900">
                {DEPLOYMENT_MODES.production.files}
              </p>
              <h3 className="text-lg font-semibold text-slate-950">
                {DEPLOYMENT_MODES.production.title}
              </h3>
              <p className="text-sm text-slate-600">{DEPLOYMENT_MODES.production.subtitle}</p>
            </div>

            <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
              {DEPLOYMENT_MODES.production.stack.map((layer) => (
                <div key={layer.component} className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs font-semibold text-slate-950">
                    {layer.component}
                  </dt>
                  <dd className="col-span-8 text-xs sm:text-sm text-slate-600">{layer.role}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="text-xs text-slate-500">
            Contenedores aislados bajo red interna propia, sin salida a servicios comerciales.
          </p>
        </article>

        <article className="lg:col-span-7 rounded-lg border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="font-mono text-xs text-blue-900">
                  Requisitos: {DEPLOYMENT_MODES.local.requirements}
                </p>
                <h3 className="text-lg font-semibold text-slate-950">
                  {DEPLOYMENT_MODES.local.title}
                </h3>
                <p className="text-sm text-slate-600">{DEPLOYMENT_MODES.local.engine}</p>
              </div>

              <div
                role="group"
                aria-label="Seleccionar sistema operativo para arranque local"
                className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOs('unix');
                    setCopiedCommand(false);
                  }}
                  aria-pressed={selectedOs === 'unix'}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedOs === 'unix'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                  }`}
                >
                  Linux / macOS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedOs('windows');
                    setCopiedCommand(false);
                  }}
                  aria-pressed={selectedOs === 'windows'}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedOs === 'windows'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                  }`}
                >
                  Windows
                </button>
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-4 space-y-2">
              <p className="text-xs text-slate-500">{osConfig.instruction}</p>
              <div className="flex items-center justify-between gap-3">
                <code
                  data-testid="os-run-command"
                  className="font-mono text-sm font-medium text-slate-950 break-all"
                >
                  {osConfig.command}
                </code>
                <button
                  type="button"
                  onClick={handleCopyCommand}
                  aria-label="Copiar comando de arranque"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  {copiedCommand ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-800" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">Servicios resultantes en local</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {DEPLOYMENT_MODES.local.services.map((service) => (
                <div
                  key={service.name}
                  className="rounded-md border border-slate-200 bg-white px-3.5 py-2.5 space-y-0.5"
                >
                  <p className="text-xs font-semibold text-slate-900">{service.name}</p>
                  <p className="font-mono text-[11px] text-blue-900 break-all">{service.url}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Slide08ScopeAndPhaseTwo() {
  return (
    <section aria-labelledby="slide-08-title" className="space-y-7">
      <header className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">08</span>
          <span aria-hidden="true">·</span>
          <span>Gestión de Alcance y Continuidad</span>
        </div>
        <h2
          id="slide-08-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Qué queda fuera del MVP Core (Fase 2 / Extensión Completa)
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Los módulos siguientes ya existen dentro del repositorio completo como extensiones
          adicionales; se mantienen fuera del MVP Core para mantener una validación acotada y sin
          riesgos.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 rounded-lg border border-slate-200 bg-slate-50/70 p-6 space-y-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-blue-900">En foco hoy</p>
            <h3 className="text-base font-semibold text-slate-950">Núcleo MVP Core (Bloques A–E)</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700 border-t border-slate-200 pt-4">
            <li>A. Núcleo criptográfico RFC 6238 / 4226 / ES256</li>
            <li>B. Backend API REST, JWKS y persistencia</li>
            <li>C. Anti-replay, rate limit, X-API-Key y auditoría</li>
            <li>D. Cliente PWA offline con bóveda IndexedDB</li>
            <li>E. Orquestación Docker y arranque local rápido</li>
          </ul>
          <p className="text-xs leading-relaxed text-slate-500 border-t border-slate-200 pt-3">
            Permite a dirección validar seguridad, experiencia offline e integración antes de
            desplegar capacidades avanzadas.
          </p>
        </aside>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PHASE_TWO_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono text-blue-900 tabular-nums">Fase 2 · 0{idx + 1}</span>
                  <span className="font-mono text-[11px] text-slate-600 truncate">
                    {item.modulePath}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
              <p className="text-xs font-medium text-slate-800 border-t border-slate-100 pt-2.5">
                Valor: {item.executiveImpact}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const DEFAULT_DEMO_URI =
  'otpauth://totp/sovereign-totp:direccion@org.local?secret=JBSWY3DPEHPK3PXP&algorithm=SHA256&digits=6&period=30';

export function Slide09AcceptanceAndDemo() {
  const [sim, setSim] = useState(createInitialSimulatorState);
  const [pinInput, setPinInput] = useState('482910');
  const [pinError, setPinError] = useState<string | null>(null);
  const [uriInput, setUriInput] = useState(DEFAULT_DEMO_URI);
  const [uriError, setUriError] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const totp = computeTotpWindow(nowMs, 'sovereign-totp:acceptance');
  const completedCount = countCompletedCriteria(sim);

  const stepDoneMap: Record<(typeof ACCEPTANCE_CRITERIA)[number]['id'], boolean> = {
    vault: sim.vaultCreated,
    enroll: sim.enrolled,
    verify: sim.verifiedOnce,
    antiReplay: sim.antiReplayVerified,
    bruteForce: sim.lockedOut,
    offline: sim.offlineVerified,
  };

  const handleCreateVault = () => {
    const res = submitVaultPin(sim, pinInput);
    setSim(res.state);
    setPinError(res.ok ? null : (res.error ?? 'PIN inválido.'));
  };

  const handleEnroll = () => {
    const res = enrollOtpAccount(sim, uriInput);
    setSim(res.state);
    setUriError(res.ok ? null : (res.error ?? 'Error de enrolamiento.'));
  };

  const handleVerifyValid = () => {
    setSim((prev) => verifyOtpSubmission(prev, totp.code, totp.code, totp.timeStep));
  };

  const handleSimulateBruteForce = () => {
    setSim((prev) => {
      let next = prev;
      for (let i = 0; i < 5; i += 1) {
        next = verifyOtpSubmission(next, '000000', totp.code, totp.timeStep);
        if (next.lockedOut) break;
      }
      return next;
    });
  };

  const handleToggleOffline = () => {
    setSim((prev) => setOfflineSimulation(prev, !prev.offlineMode));
  };

  const handleReset = () => {
    setSim(createInitialSimulatorState());
    setPinError(null);
    setUriError(null);
  };

  return (
    <section aria-labelledby="slide-09-title" className="space-y-5">
      <header className="space-y-1.5 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-blue-900">09</span>
            <span aria-hidden="true">·</span>
            <span>Flujo de Prueba Mínima del MVP · Criterios de Aceptación</span>
          </div>
          <span
            data-testid="acceptance-progress"
            className="font-mono font-semibold tabular-nums text-slate-900"
          >
            Criterios verificados: {completedCount} / 6
          </span>
        </div>
        <h2
          id="slide-09-title"
          className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-slate-950"
        >
          Validación verificable en 6 pasos ante comité
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
          Cada criterio oficial del documento MVP puede ejecutarse en vivo en el simulador adjunto o
          directamente sobre el entorno local con{' '}
          <code className="font-mono text-xs text-slate-900">
            infra/scripts/create_api_client.py
          </code>
          .
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <ol className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
          {ACCEPTANCE_CRITERIA.map((step) => {
            const isDone = stepDoneMap[step.id];
            return (
              <li
                key={step.id}
                className="px-4 py-3 flex items-start justify-between gap-4"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-mono font-semibold text-blue-900 tabular-nums">
                      0{step.stepNumber}
                    </span>
                    <span className="font-semibold text-slate-950">{step.tag}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono text-slate-600">{step.expectedStatus}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-snug">{step.instruction}</p>
                </div>

                <span
                  className={`font-mono text-xs font-medium whitespace-nowrap shrink-0 pt-0.5 ${
                    isDone ? 'text-emerald-800' : 'text-slate-400'
                  }`}
                >
                  {isDone ? 'Verificado' : 'Pendiente'}
                </span>
              </li>
            );
          })}
        </ol>

        <aside
          aria-label="Simulador interactivo de criterios de aceptación"
          className="lg:col-span-5 rounded-lg border border-slate-200 bg-slate-50/80 p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950">
                Demostración interactiva del flujo
              </h3>
              <p className="text-xs text-slate-500">
                Ejecute los 6 criterios de aceptación en orden
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reiniciar</span>
            </button>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="demo-pin-input" className="block text-xs font-medium text-slate-700">
                1. PIN de bóveda PWA (6–12 dígitos numéricos)
              </label>
              <div className="flex gap-2">
                <input
                  id="demo-pin-input"
                  type="text"
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm text-slate-950 focus:border-blue-900 focus:outline-none"
                  placeholder="Ej. 482910"
                />
                <button
                  type="button"
                  onClick={handleCreateVault}
                  className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Crear bóveda
                </button>
              </div>
              {pinError && (
                <p role="alert" className="text-xs text-red-800 font-medium">
                  {pinError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="demo-uri-input" className="block text-xs font-medium text-slate-700">
                2. Enrolamiento (URI otpauth:// o API Key local)
              </label>
              <div className="flex gap-2">
                <input
                  id="demo-uri-input"
                  type="text"
                  value={uriInput}
                  onChange={(e) => setUriInput(e.target.value)}
                  className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-950 focus:border-blue-900 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleEnroll}
                  className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Enrolar
                </button>
              </div>
              {uriError && (
                <p role="alert" className="text-xs text-red-800 font-medium">
                  {uriError}
                </p>
              )}
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Código TOTP vigente (ventana 30 s)</span>
                <span className="font-mono tabular-nums text-blue-900">
                  {totp.secondsRemaining} s
                </span>
              </div>
              <p
                data-testid="sim-totp-code"
                className="font-mono text-2xl font-semibold tracking-wider tabular-nums text-slate-950"
              >
                {sim.enrolled ? formatTotpCode(totp.code) : '--- ---'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleVerifyValid}
                  className="rounded-md bg-blue-900 px-3 py-2 text-xs font-medium text-white hover:bg-blue-950 cursor-pointer whitespace-nowrap"
                >
                  {sim.verifiedOnce ? '4. Reenviar (Anti-Replay)' : '3. Verificar POST /v1/verify'}
                </button>
                <button
                  type="button"
                  onClick={handleSimulateBruteForce}
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                >
                  5. Probar 5 fallos (423)
                </button>
              </div>
              <button
                type="button"
                onClick={handleToggleOffline}
                className={`w-full rounded-md border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  sim.offlineMode
                    ? 'border-emerald-900 bg-emerald-900 text-white hover:bg-emerald-950'
                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                {sim.offlineMode
                  ? '6. Sin conexión activa (PWA operativa) · Reconectar'
                  : '6. Desconectar internet y probar PWA offline'}
              </button>
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            data-testid="sim-status-box"
            className="rounded-md border border-slate-200 bg-white p-3 space-y-1"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-500">Última respuesta del servicio</span>
              {sim.lastStatusCode !== null ? (
                <span
                  className={`font-mono font-semibold ${
                    sim.lastStatusCode === 200 ? 'text-emerald-800' : 'text-red-800'
                  }`}
                >
                  HTTP {sim.lastStatusCode}
                </span>
              ) : sim.offlineMode ? (
                <span className="font-mono font-semibold text-emerald-800">Sin red · Local</span>
              ) : null}
            </div>
            <p className="text-xs leading-relaxed text-slate-800">{sim.lastMessage}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
