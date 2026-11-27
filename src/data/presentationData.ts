export type SlideChapter =
  | 'proposito'
  | 'arquitectura'
  | 'seguridad'
  | 'hoja-de-ruta'
  | 'validacion';

export interface SlideDefinition {
  id: string;
  number: string;
  chapter: SlideChapter;
  chapterLabel: string;
  shortTitle: string;
  title: string;
  speakerNote: string;
}

export interface LifecycleStage {
  id: string;
  step: string;
  label: string;
  actor: string;
  summary: string;
  detail: string;
  artifact: string;
}

export interface CryptoSpec {
  id: string;
  area: string;
  standard: string;
  implementation: string;
  businessValue: string;
}

export type EndpointCategory = 'todos' | 'enrolamiento' | 'verificacion' | 'sesiones' | 'operacion';

export interface ApiEndpointSpec {
  id: string;
  method: 'POST' | 'GET';
  path: string;
  category: Exclude<EndpointCategory, 'todos'>;
  categoryLabel: string;
  behavior: string;
  output: string;
}

export interface SecurityControlSpec {
  id: string;
  index: string;
  title: string;
  mechanism: string;
  guarantee: string;
  httpSignal: string;
}

export interface PhaseTwoItem {
  id: string;
  modulePath: string;
  title: string;
  description: string;
  executiveImpact: string;
}

export interface AcceptanceStepSpec {
  id: 'vault' | 'enroll' | 'verify' | 'antiReplay' | 'bruteForce' | 'offline';
  stepNumber: number;
  tag: string;
  title: string;
  instruction: string;
  expectedResult: string;
  expectedStatus: string;
}

export const PROJECT_META = {
  codeName: 'sovereign-totp',
  fullTitle: 'Servicio Soberano de Autenticación Multifactorial (TOTP)',
  documentType: 'Documento de Producto Mínimo Viable (MVP)',
  license: 'Apache-2.0',
  standards: ['RFC 6238 (TOTP)', 'RFC 4226 (HOTP)', 'JWT ES256'],
  purposeStatement:
    'Demostrar un servicio completo de segundo factor de autenticación (2FA) basado en tiempo (TOTP) que funciona 100% en infraestructura propia o en local, sin depender de nubes comerciales ni aplicaciones autenticadoras propietarias externas.',
};

export const SLIDES: SlideDefinition[] = [
  {
    id: 'portada',
    number: '01',
    chapter: 'proposito',
    chapterLabel: 'Resumen Ejecutivo',
    shortTitle: 'Portada',
    title: 'Servicio Soberano de Autenticación Multifactorial (TOTP)',
    speakerNote:
      'Abrir posicionando el valor estratégico para dirección: soberanía tecnológica total sobre el segundo factor de autenticación, licencia Apache-2.0 y cumplimiento estricto de RFC 6238, RFC 4226 y JWT ES256 sin dependencia de proveedores externos.',
  },
  {
    id: 'proposito-ciclo',
    number: '02',
    chapter: 'proposito',
    chapterLabel: 'Propósito del MVP',
    shortTitle: 'Propósito y Ciclo',
    title: 'Propósito del MVP y ciclo completo de autenticación',
    speakerNote:
      'Explicar que el MVP no es una prueba aislada, sino el ciclo 2FA íntegro de principio a fin: desde el alta por QR/Base32 hasta la emisión y validación sin red de tokens JWT ES256.',
  },
  {
    id: 'nucleo-criptografico',
    number: '03',
    chapter: 'arquitectura',
    chapterLabel: 'Alcance Técnico · Bloque A',
    shortTitle: 'Núcleo Criptográfico',
    title: 'Núcleo criptográfico basado en estándares abiertos',
    speakerNote:
      'Destacar las garantías técnicas auditables: semillas generadas con CSPRNG, cifradas en reposo con AES-256-GCM (nonce de 12 bytes y AAD), firmas asimétricas ES256 y comparación en tiempo constante.',
  },
  {
    id: 'backend-api',
    number: '04',
    chapter: 'arquitectura',
    chapterLabel: 'Alcance Técnico · Bloque B',
    shortTitle: 'Backend API',
    title: 'Backend API, persistencia y contrato de integración',
    speakerNote:
      'Mostrar la superficie mínima y limpia de la API REST: solo siete grupos de endpoints cubren enrolamiento, verificación con JWT corto (<= 5 min), respaldos, revocación y verificación offline mediante JWKS.',
  },
  {
    id: 'seguridad-privacidad',
    number: '05',
    chapter: 'seguridad',
    chapterLabel: 'Alcance Técnico · Bloque C',
    shortTitle: 'Seguridad y Privacidad',
    title: 'Controles mínimos de seguridad y privacidad por diseño',
    speakerNote:
      'Subrayar cómo se mitigan los vectores críticos desde el MVP: anti-replay estricto por ventana, rate limit con bloqueo progresivo (423/429), X-API-Key con tiempo constante y auditoría seudonimizada.',
  },
  {
    id: 'cliente-pwa',
    number: '06',
    chapter: 'seguridad',
    chapterLabel: 'Alcance Técnico · Bloque D',
    shortTitle: 'Cliente PWA Offline',
    title: 'Aplicación cliente PWA con bóveda cifrada sin conexión',
    speakerNote:
      'Hacer énfasis en la independencia operativa: el usuario no necesita instalar apps propietarias de terceros. Su navegador almacena las semillas en IndexedDB cifrado con WebCrypto y PIN, nunca en localStorage.',
  },
  {
    id: 'orquestacion-arranque',
    number: '07',
    chapter: 'hoja-de-ruta',
    chapterLabel: 'Alcance Técnico · Bloque E y Ejecución',
    shortTitle: 'Despliegue y Arranque',
    title: 'Orquestación en producción y arranque local inmediato',
    speakerNote:
      'Resaltar la baja fricción de adopción y demo: arquitectura contenerizada lista para producción (Nginx TLS, FastAPI, PostgreSQL, Redis) y un modo local de doble clic (run.bat / run.sh) sin Docker.',
  },
  {
    id: 'alcance-fase2',
    number: '08',
    chapter: 'hoja-de-ruta',
    chapterLabel: 'Gestión de Alcance',
    shortTitle: 'MVP vs. Fase 2',
    title: 'Frontera del MVP Core y extensión completa de Fase 2',
    speakerNote:
      'Transmitir disciplina de producto: el repositorio completo ya contempla consola administrativa, detección de anomalías Isolation Forest, SDKs y CI/CD con SBOM y k6, sin bloquear la validación del núcleo MVP.',
  },
  {
    id: 'criterios-aceptacion',
    number: '09',
    chapter: 'validacion',
    chapterLabel: 'Validación Ejecutiva',
    shortTitle: 'Criterios de Aceptación',
    title: 'Flujo de prueba mínima y criterios de aceptación del MVP',
    speakerNote:
      'Cerrar con evidencia verificable: recorrer los 6 criterios de aceptación en vivo usando el simulador interactivo para demostrar el PIN de bóveda, verificación HTTP 200, anti-replay HTTP 401, bloqueo HTTP 423 y operación offline.',
  },
];

export const NAV_CHAPTERS: Array<{ chapter: SlideChapter; label: string; targetSlideIndex: number }> = [
  { chapter: 'proposito', label: 'Propósito', targetSlideIndex: 0 },
  { chapter: 'arquitectura', label: 'Arquitectura', targetSlideIndex: 2 },
  { chapter: 'seguridad', label: 'Seguridad y PWA', targetSlideIndex: 4 },
  { chapter: 'hoja-de-ruta', label: 'Despliegue y Fase 2', targetSlideIndex: 6 },
  { chapter: 'validacion', label: 'Validación', targetSlideIndex: 8 },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'portal',
    step: '01',
    label: 'Usuario / Portal',
    actor: 'Plataforma integradora',
    summary: 'Inicia la solicitud de segundo factor autenticada mediante X-API-Key.',
    detail:
      'Cualquier portal institucional o aplicación interna consume el servicio sobre infraestructura propia sin redirigir identidad a nubes comerciales.',
    artifact: 'Header X-API-Key (hash + tiempo constante)',
  },
  {
    id: 'enrolamiento',
    step: '02',
    label: 'Enrolamiento QR / Base32',
    actor: 'POST /v1/enroll/start y confirm',
    summary: 'Genera semilla CSPRNG cifrada, código QR SVG, clave Base32 y 10 respaldos.',
    detail:
      'La semilla se cifra en reposo con AES-256-GCM y solo se activa tras validar el primer código TOTP generado por el usuario.',
    artifact: 'URI otpauth:// + QR SVG + 10 códigos de respaldo',
  },
  {
    id: 'pwa-offline',
    step: '03',
    label: 'Generación TOTP Offline (PWA)',
    actor: 'Cliente navegador (frontend/client/)',
    summary: 'Calcula códigos de 6 dígitos cada 30 segundos sin conexión a internet.',
    detail:
      'La bóveda local vive en IndexedDB cifrada con WebCrypto (AES-256-GCM + PBKDF2-SHA256) protegida por PIN de 6 a 12 dígitos.',
    artifact: 'Código TOTP RFC 6238 (ventana de 30 s)',
  },
  {
    id: 'verificacion',
    step: '04',
    label: 'Verificación + Anti-Replay + Lockout',
    actor: 'POST /v1/verify y seguridad',
    summary: 'Valida en tiempo constante, bloquea reenvíos y frena ataques de fuerza bruta.',
    detail:
      'Rechaza reutilización dentro de la misma ventana (HTTP 401), aplica rate limit por IP/usuario y bloqueo progresivo (HTTP 423/429) tras 5 fallos.',
    artifact: 'Auditoría seudonimizada (actor_hash, ip_hash)',
  },
  {
    id: 'jwt-es256',
    step: '05',
    label: 'Emisión y Validación JWT ES256',
    actor: 'Sesión corta y JWKS público',
    summary: 'Emite token JWT asimétrico ES256 (<= 5 min) verificable sin consultas de red.',
    detail:
      'Los servicios consumidores validan la firma usando GET /.well-known/jwks.json y gestionan ciclo de vida con introspect y revoke.',
    artifact: 'JWT ES256 (<= 5 min) + /.well-known/jwks.json',
  },
];

export const CRYPTO_SPECS: CryptoSpec[] = [
  {
    id: 'totp-hotp',
    area: 'Algoritmos OTP',
    standard: 'RFC 4226 (HOTP) · RFC 6238 (TOTP)',
    implementation:
      'Generación con HMAC-SHA256 y HMAC-SHA512; soporte opcional para SHA-1 estrictamente por compatibilidad heredada.',
    businessValue: 'Elimina dependencia de algoritmos débiles manteniendo interoperabilidad.',
  },
  {
    id: 'seed-gen',
    area: 'Semillas y provisión',
    standard: 'CSPRNG · Base32 · otpauth://',
    implementation:
      'Generación criptográficamente segura de semillas, codificación estándar Base32 y construcción de URI otpauth://.',
    businessValue: 'Entropía verificable y portabilidad directa entre clientes compatibles.',
  },
  {
    id: 'encryption-rest',
    area: 'Cifrado en reposo',
    standard: 'AES-256-GCM (nonce 12 bytes + AAD)',
    implementation:
      'Todas las semillas TOTP se persisten cifradas con autenticación integrada (nonce único de 12 bytes y datos asociados AAD).',
    businessValue: 'Protege la base de datos frente a filtraciones o accesos no autorizados.',
  },
  {
    id: 'jwt-jwks',
    area: 'Atestación de sesión',
    standard: 'JWT Asimétrico ES256 · JWKS',
    implementation:
      'Firma y verificación con criptografía de curva elíptica ES256 y publicación de llaves públicas en endpoint JWKS.',
    businessValue: 'Permite a portales internos validar sesiones sin llamadas de red síncronas.',
  },
  {
    id: 'backup-timing',
    area: 'Respaldo y resistencia a timing',
    standard: 'Tiempo constante · HMAC-SHA256 + pepper',
    implementation:
      'Comparación en tiempo constante para evitar ataques de temporización; 10 códigos de respaldo de un solo uso guardados únicamente como hash HMAC-SHA256 con pepper.',
    businessValue: 'Garantiza recuperación segura de acceso sin exponer secretos en claro.',
  },
];

export const API_ENDPOINTS: ApiEndpointSpec[] = [
  {
    id: 'enroll-start',
    method: 'POST',
    path: '/v1/enroll/start',
    category: 'enrolamiento',
    categoryLabel: 'Enrolamiento',
    behavior: 'Genera semilla cifrada en servidor, gráfico QR SVG y clave en formato Base32.',
    output: 'QR SVG + Base32 + URI otpauth://',
  },
  {
    id: 'enroll-confirm',
    method: 'POST',
    path: '/v1/enroll/confirm',
    category: 'enrolamiento',
    categoryLabel: 'Enrolamiento',
    behavior: 'Valida el primer código TOTP, activa la cuenta y entrega 10 códigos de respaldo una sola vez.',
    output: 'Cuenta activa + 10 respaldos (única entrega)',
  },
  {
    id: 'verify',
    method: 'POST',
    path: '/v1/verify',
    category: 'verificacion',
    categoryLabel: 'Verificación',
    behavior: 'Valida el código TOTP vigente aplicando anti-replay y emite JWT ES256 de corta duración.',
    output: 'HTTP 200 + JWT ES256 (<= 5 min)',
  },
  {
    id: 'verify-backup',
    method: 'POST',
    path: '/v1/verify/backup',
    category: 'verificacion',
    categoryLabel: 'Verificación',
    behavior: 'Permite acceso único mediante un código de respaldo válido y lo invalida de inmediato.',
    output: 'Acceso único + invalidación del hash',
  },
  {
    id: 'token-lifecycle',
    method: 'POST',
    path: '/v1/token/introspect y /v1/token/revoke',
    category: 'sesiones',
    categoryLabel: 'Sesiones JWT',
    behavior: 'Control activo del ciclo de vida, inspección de validez y revocación explícita de sesiones JWT.',
    output: 'Estado de vigencia / revocación',
  },
  {
    id: 'jwks',
    method: 'GET',
    path: '/.well-known/jwks.json',
    category: 'sesiones',
    categoryLabel: 'Sesiones JWT',
    behavior: 'Expone las llaves públicas asimétricas para validar firmas JWT localmente sin tráfico de red.',
    output: 'JSON Web Key Set (ES256)',
  },
  {
    id: 'health-ready',
    method: 'GET',
    path: '/health y /ready',
    category: 'operacion',
    categoryLabel: 'Operación',
    behavior: 'Verificación de disponibilidad del servicio y preparación de dependencias para orquestadores.',
    output: 'Estado liveness / readiness',
  },
];

export const SECURITY_CONTROLS: SecurityControlSpec[] = [
  {
    id: 'anti-replay',
    index: '01',
    title: 'Protección Anti-Replay',
    mechanism: 'Registro de consumo por ventana de 30 s',
    guarantee:
      'Un código TOTP válido solo puede utilizarse una única vez dentro de su ventana temporal. Cualquier reintento idéntico se rechaza.',
    httpSignal: 'HTTP 401 Rechazado',
  },
  {
    id: 'rate-limit',
    index: '02',
    title: 'Rate Limit y Bloqueo Progresivo',
    mechanism: 'Control dual por dirección IP y por usuario',
    guarantee:
      'Frena intentos automatizados y ataques de fuerza bruta aplicando límites de tasa y bloqueo temporal tras 5 códigos inválidos consecutivos.',
    httpSignal: 'HTTP 423 / HTTP 429',
  },
  {
    id: 'api-key',
    index: '03',
    title: 'Autenticación de Plataformas Integradoras',
    mechanism: 'Cabecera X-API-Key con hash y tiempo constante',
    guarantee:
      'Solo sistemas autorizados pueden invocar enrolamientos y verificaciones; las llaves se validan sin almacenar secretos en texto plano.',
    httpSignal: 'Header X-API-Key',
  },
  {
    id: 'audit',
    index: '04',
    title: 'Auditoría Seudonimizada',
    mechanism: 'actor_hash e ip_hash (HMAC-SHA256 + pepper)',
    guarantee:
      'Registra trazabilidad completa para investigación de incidentes sin exponer identificadores personales ni direcciones IP en claro.',
    httpSignal: 'backend/app/audit',
  },
];

export const PWA_CAPABILITIES = [
  {
    label: 'Operación sin conexión',
    detail:
      'Funciona íntegramente en el navegador web y opera 100% sin conexión a internet tras el primer cargado.',
  },
  {
    label: 'Bóveda criptográfica local',
    detail:
      'Almacenamiento en IndexedDB cifrado con WebCrypto (AES-256-GCM + PBKDF2-SHA256) protegido por PIN del usuario (6–12 dígitos).',
  },
  {
    label: 'Política cero localStorage',
    detail:
      'Las semillas secretas nunca se escriben en localStorage ni en texto plano; el descifrado ocurre solo en memoria tras desbloquear el PIN.',
  },
  {
    label: 'Experiencia de alta y verificación',
    detail:
      'Soporta importación de URI otpauth://, clave Base32 o alta directa contra servidor, listado de códigos con cuenta regresiva de 30 s y pantalla de verificación.',
  },
];

export const DEPLOYMENT_MODES = {
  production: {
    title: 'Modo Producción',
    subtitle: 'Contenedores aislados listos para infraestructura propia',
    files: 'docker-compose.yml · Makefile',
    stack: [
      { component: 'Nginx TLS', role: 'Terminación TLS y proxy inverso endurecido' },
      { component: 'FastAPI', role: 'Servicio API REST y núcleo criptográfico TOTP/JWT' },
      { component: 'PostgreSQL', role: 'Persistencia relacional de semillas cifradas y auditoría' },
      { component: 'Redis', role: 'Control anti-replay, rate limiting y bloqueos temporales' },
    ],
  },
  local: {
    title: 'Modo Local Rápido (sin Docker)',
    subtitle: 'Arranque directo para validación técnica y demostraciones ejecutivas',
    files: 'run.sh · run.bat · README.md',
    requirements: 'Python 3.11+ y Node.js 20+',
    engine: 'Arranque directo con SQLite y almacenamiento en memoria sin requerir Docker.',
    commands: {
      windows: {
        label: 'Windows',
        instruction: 'Hacer doble clic en el script de arranque:',
        command: 'run.bat',
      },
      unix: {
        label: 'Linux / macOS',
        instruction: 'Otorgar permisos de ejecución y lanzar:',
        command: 'chmod +x run.sh && ./run.sh',
      },
    },
    services: [
      { name: 'Cliente PWA', url: 'http://localhost:5173' },
      { name: 'API + Docs', url: 'http://127.0.0.1:8000/v1/docs' },
      { name: 'Salud API', url: 'http://127.0.0.1:8000/health' },
    ],
  },
};

export const PHASE_TWO_ITEMS: PhaseTwoItem[] = [
  {
    id: 'admin-console',
    modulePath: 'frontend/admin-console/',
    title: 'Consola Administrativa Web',
    description:
      'Gestión centralizada de políticas de autenticación, rotación de claves criptográficas en caliente y reinicio de dispositivo asistido.',
    executiveImpact: 'Gobierno operativo para equipos de soporte y mesa de ayuda.',
  },
  {
    id: 'heuristics',
    modulePath: 'backend/app/heuristics/',
    title: 'Detector Local de Anomalías (Isolation Forest)',
    description:
      'Motor heurístico local basado en Isolation Forest para identificar patrones atípicos de verificación sin enviar telemetría externa.',
    executiveImpact: 'Detección proactiva de abuso preservando soberanía de datos.',
  },
  {
    id: 'sdks',
    modulePath: 'sdk/',
    title: 'SDKs Empaquetados y Portal de Trámites Demo',
    description:
      'Bibliotecas listas para Python y JavaScript acompañadas de un Portal de Trámites de demostración para acelerar la integración.',
    executiveImpact: 'Reduce el tiempo de adopción por parte de las áreas de sistemas.',
  },
  {
    id: 'cicd-qa',
    modulePath: 'GitLab CI/CD · SBOM · k6',
    title: 'Aseguramiento DevSecOps y Rendimiento',
    description:
      'Pipeline automatizado CI/CD en GitLab, generación de inventario de componentes (SBOM) y pruebas de carga con k6.',
    executiveImpact: 'Cumplimiento auditable de cadena de suministro y capacidad.',
  },
];

export const ACCEPTANCE_CRITERIA: AcceptanceStepSpec[] = [
  {
    id: 'vault',
    stepNumber: 1,
    tag: 'Bóveda',
    title: 'Inicializar bóveda local protegida por PIN',
    instruction: 'Abrir http://localhost:5173 y crear un PIN numérico de 6 a 12 dígitos.',
    expectedResult: 'Bóveda IndexedDB cifrada con AES-256-GCM + PBKDF2-SHA256 activa.',
    expectedStatus: 'Bóveda desbloqueada',
  },
  {
    id: 'enroll',
    stepNumber: 2,
    tag: 'Enrolar',
    title: 'Importar semilla o iniciar alta con API Key local',
    instruction:
      'Importar una URI otpauth:// o iniciar alta con una API Key local creada mediante infra/scripts/create_api_client.py.',
    expectedResult: 'Cuenta enrolada y generando código TOTP vigente cada 30 s.',
    expectedStatus: 'Cuenta activa',
  },
  {
    id: 'verify',
    stepNumber: 3,
    tag: 'Verificar',
    title: 'Validar código TOTP de 6 dígitos en API',
    instruction: 'Enviar el código vigente de 6 dígitos a POST /v1/verify.',
    expectedResult: 'Respuesta HTTP 200 con emisión de token JWT ES256 (<= 5 min).',
    expectedStatus: 'HTTP 200 + JWT',
  },
  {
    id: 'antiReplay',
    stepNumber: 4,
    tag: 'Anti-Replay',
    title: 'Reenviar el mismo código en la misma ventana',
    instruction: 'Reenviar exactamente el mismo código TOTP dentro de los mismos 30 s.',
    expectedResult: 'Rechazo inmediato por política anti-replay.',
    expectedStatus: 'HTTP 401 Rechazado',
  },
  {
    id: 'bruteForce',
    stepNumber: 5,
    tag: 'Fuerza Bruta',
    title: 'Enviar 5 códigos inválidos consecutivos',
    instruction: 'Simular 5 intentos fallidos seguidos contra POST /v1/verify.',
    expectedResult: 'Activación automática de bloqueo temporal progresivo.',
    expectedStatus: 'HTTP 423 Bloqueo',
  },
  {
    id: 'offline',
    stepNumber: 6,
    tag: 'Offline',
    title: 'Desconectar internet y validar generación local',
    instruction:
      'Desconectar internet en el navegador y comprobar que la PWA sigue generando códigos TOTP correctamente.',
    expectedResult: 'Generación RFC 6238 continua sin red desde la bóveda local.',
    expectedStatus: 'PWA 100% Offline',
  },
];
