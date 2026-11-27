import { useEffect, useState } from 'react';
import {
  API_ENDPOINTS,
  CRYPTO_SPECS,
  EndpointCategory,
  PWA_CAPABILITIES,
  SECURITY_CONTROLS,
} from '../../data/presentationData';
import {
  computeTotpWindow,
  filterApiEndpoints,
  formatTotpCode,
} from '../../utils/presentationLogic';

export function Slide03CryptoCore() {
  return (
    <section aria-labelledby="slide-03-title" className="space-y-6">
      <header className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">03</span>
          <span aria-hidden="true">·</span>
          <span>Alcance Técnico del MVP · Componente A</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-slate-700">backend/app/crypto/</span>
        </div>
        <h2
          id="slide-03-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Núcleo criptográfico basado en estándares abiertos
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Toda la generación de códigos, custodia de semillas y firma de sesiones reside en un
          módulo criptográfico propio, auditable y libre de algoritmos propietarios.
        </p>
      </header>

      <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th scope="col" className="py-3 px-4 w-[18%]">
                Capacidad
              </th>
              <th scope="col" className="py-3 px-4 w-[24%]">
                Estándar / Primitiva
              </th>
              <th scope="col" className="py-3 px-4 w-[36%]">
                Implementación en el MVP
              </th>
              <th scope="col" className="py-3 px-4 w-[22%]">
                Garantía para dirección
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {CRYPTO_SPECS.map((item) => (
              <tr key={item.id} className="align-top">
                <td className="py-3.5 px-4 font-semibold text-slate-950">{item.area}</td>
                <td className="py-3.5 px-4 font-mono text-xs text-blue-950 leading-relaxed">
                  {item.standard}
                </td>
                <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                  {item.implementation}
                </td>
                <td className="py-3.5 px-4 text-slate-600 leading-relaxed">{item.businessValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const ENDPOINT_FILTERS: Array<{ id: EndpointCategory; label: string }> = [
  { id: 'todos', label: 'Todos (7)' },
  { id: 'enrolamiento', label: 'Enrolamiento' },
  { id: 'verificacion', label: 'Verificación' },
  { id: 'sesiones', label: 'Sesiones JWT' },
  { id: 'operacion', label: 'Operación' },
];

export function Slide04BackendApi() {
  const [category, setCategory] = useState<EndpointCategory>('todos');
  const filtered = filterApiEndpoints(API_ENDPOINTS, category);

  return (
    <section aria-labelledby="slide-04-title" className="space-y-6">
      <header className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">04</span>
          <span aria-hidden="true">·</span>
          <span>Alcance Técnico del MVP · Componente B</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-slate-700">
            backend/app/{'{main.py,core,api/v1,models,schemas,services}'}
          </span>
        </div>
        <h2
          id="slide-04-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Backend API y contrato de persistencia
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Interfaz REST concisa para integrar cualquier portal institucional: cubre alta, emisión de
          JWT ES256 de corta duración (≤ 5 min), respaldos y validación sin red vía JWKS.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filtrar endpoints por dominio funcional"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {ENDPOINT_FILTERS.map((filter) => {
            const isActive = category === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setCategory(filter.id)}
                aria-pressed={isActive}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-200/70 hover:text-slate-950'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-slate-500 tabular-nums">
          Mostrando {filtered.length} de {API_ENDPOINTS.length} endpoints
        </p>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th scope="col" className="py-3 px-4 w-[10%]">
                Método
              </th>
              <th scope="col" className="py-3 px-4 w-[28%]">
                Ruta API
              </th>
              <th scope="col" className="py-3 px-4 w-[40%]">
                Comportamiento
              </th>
              <th scope="col" className="py-3 px-4 w-[22%]">
                Resultado / Contrato
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {filtered.map((endpoint) => (
              <tr key={endpoint.id} className="align-top">
                <td className="py-3 px-4 font-mono text-xs font-semibold text-blue-900 whitespace-nowrap">
                  {endpoint.method}
                </td>
                <td className="py-3 px-4 font-mono text-xs font-medium text-slate-950">
                  {endpoint.path}
                </td>
                <td className="py-3 px-4 text-slate-700 leading-relaxed">{endpoint.behavior}</td>
                <td className="py-3 px-4 font-mono text-xs text-slate-600 leading-relaxed">
                  {endpoint.output}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Slide05SecurityAndPrivacy() {
  return (
    <section aria-labelledby="slide-05-title" className="space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">05</span>
          <span aria-hidden="true">·</span>
          <span>Alcance Técnico del MVP · Componente C</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-slate-700">backend/app/{'{security,audit}'}</span>
        </div>
        <h2
          id="slide-05-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Controles mínimos de seguridad y privacidad
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Defensa en profundidad incorporada desde el núcleo MVP para prevenir reutilización de
          códigos, ataques de fuerza bruta y exposición de datos personales en bitácoras.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECURITY_CONTROLS.map((control) => (
          <article
            key={control.id}
            className="rounded-lg border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <span className="font-mono font-medium text-blue-900 tabular-nums">
                  Control {control.index}
                </span>
                <span className="font-mono text-slate-700">{control.httpSignal}</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-950">{control.title}</h3>
              <p className="text-sm leading-relaxed text-slate-700">{control.guarantee}</p>
            </div>
            <div className="border-t border-slate-100 pt-3 text-xs text-slate-500 flex items-center justify-between gap-3">
              <span>Mecanismo</span>
              <span className="font-mono text-slate-800 text-right">{control.mechanism}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Slide06ClientPwa() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [previewOffline, setPreviewOffline] = useState<boolean>(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const totp = computeTotpWindow(nowMs, 'sovereign-totp:direccion');
  const progressRatio = totp.secondsRemaining / 30;

  return (
    <section aria-labelledby="slide-06-title" className="space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">06</span>
          <span aria-hidden="true">·</span>
          <span>Alcance Técnico del MVP · Componente D</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-slate-700">frontend/client/</span>
        </div>
        <h2
          id="slide-06-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Aplicación cliente PWA con bóveda local cifrada
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Sustituye aplicaciones autenticadoras propietarias externas por una PWA ligera que opera
          sin conexión y protege las semillas directamente en el dispositivo del usuario.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
          {PWA_CAPABILITIES.map((cap, index) => (
            <div key={cap.label} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
              <div className="sm:col-span-4 flex items-baseline gap-2">
                <span className="font-mono text-xs text-blue-900 tabular-nums">0{index + 1}</span>
                <h3 className="text-sm font-semibold text-slate-950">{cap.label}</h3>
              </div>
              <p className="sm:col-span-8 text-sm leading-relaxed text-slate-600">{cap.detail}</p>
            </div>
          ))}
        </div>

        <aside
          aria-label="Vista previa demostrativa del cliente PWA"
          className="lg:col-span-5 rounded-lg border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between gap-6"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-semibold text-slate-950">
                  Demo visual · Cliente PWA
                </p>
                <p className="font-mono text-xs text-slate-500">
                  IndexedDB · WebCrypto AES-256-GCM
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOffline((prev) => !prev)}
                aria-pressed={previewOffline}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                  previewOffline
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {previewOffline ? 'Modo sin conexión activo' : 'Probar modo sin conexión'}
              </button>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-900">Portal Institucional · Dirección</span>
                <span className="font-mono">HMAC-SHA256</span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <p
                  data-testid="pwa-live-totp"
                  className="font-mono text-4xl font-semibold tracking-wider tabular-nums text-slate-950"
                >
                  {formatTotpCode(totp.code)}
                </p>
                <span className="font-mono text-sm font-medium tabular-nums text-blue-900">
                  {totp.secondsRemaining} s
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-blue-900 transition-transform duration-300 origin-left"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>

              <p className="text-xs text-slate-600">
                {previewOffline
                  ? 'Red desconectada: la PWA calcula el código RFC 6238 localmente sin llamadas al servidor.'
                  : 'Cuenta regresiva en tiempo real de 30 s · Semillas cifradas con PBKDF2-SHA256 y PIN.'}
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
            <span>Entradas admitidas: otpauth:// · Base32 · Servidor</span>
            <span className="font-mono text-slate-700">0 bytes en localStorage</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
