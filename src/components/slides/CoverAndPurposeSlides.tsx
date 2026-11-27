import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LIFECYCLE_STAGES, PROJECT_META } from '../../data/presentationData';

interface CoverSlideProps {
  onStartPresentation?: () => void;
  isDossier?: boolean;
}

export function Slide01Cover({ onStartPresentation, isDossier = false }: CoverSlideProps) {
  return (
    <section
      aria-labelledby="slide-01-title"
      className="flex flex-col justify-between gap-10 py-2 sm:py-4"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">01</span>
          <span aria-hidden="true">·</span>
          <span>{PROJECT_META.documentType}</span>
          <span aria-hidden="true">·</span>
          <span>Presentación a Comité de Dirección</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-sm font-medium text-blue-900 tracking-tight">
              {PROJECT_META.codeName}
            </p>
            <h1
              id="slide-01-title"
              className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-tight leading-[1.08] text-slate-950"
            >
              {PROJECT_META.fullTitle}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
              {PROJECT_META.purposeStatement}
            </p>

            {!isDossier && onStartPresentation && (
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onStartPresentation}
                  className="inline-flex items-center gap-2 rounded-md bg-blue-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-950 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                >
                  <span>Iniciar recorrido ejecutivo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-slate-500">
                  Use las flechas del teclado ← → para navegar
                </span>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 border border-slate-200 rounded-lg bg-slate-50/70 p-6">
            <p className="text-xs font-medium text-slate-500 pb-3 border-b border-slate-200">
              Ficha técnica del proyecto
            </p>
            <dl className="divide-y divide-slate-200 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-slate-500">Identificador</dt>
                <dd className="font-mono font-medium text-slate-950">{PROJECT_META.codeName}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-slate-500">Licencia</dt>
                <dd className="font-mono font-medium text-slate-950">{PROJECT_META.license}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-slate-500">Protocolo OTP</dt>
                <dd className="font-mono font-medium text-slate-950 text-right">
                  RFC 6238 · RFC 4226
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-slate-500">Sesión</dt>
                <dd className="font-mono font-medium text-slate-950">JWT ES256 + JWKS</dd>
              </div>
              <div className="pt-3 flex justify-between gap-4">
                <dt className="text-slate-500">Despliegue</dt>
                <dd className="font-medium text-slate-950 text-right">
                  Infraestructura propia / Local
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-slate-500 tabular-nums">01 · Soberanía operativa</p>
          <p className="text-sm font-semibold text-slate-950">
            100% en infraestructura propia o local
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Elimina dependencias de nubes comerciales y de aplicaciones autenticadoras propietarias
            externas.
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-xs text-slate-500 tabular-nums">02 · Seguridad verificable</p>
          <p className="text-sm font-semibold text-slate-950">
            Criptografía estándar y privacidad por diseño
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Semillas cifradas con AES-256-GCM, bóveda PWA en IndexedDB con WebCrypto y auditoría
            seudonimizada.
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="font-mono text-xs text-slate-500 tabular-nums">03 · Validación inmediata</p>
          <p className="text-sm font-semibold text-slate-950">
            6 criterios de aceptación demostrables
          </p>
          <p className="text-sm leading-relaxed text-slate-600">
            Arranque local sin Docker en minutos y arquitectura lista para contenedores aislados en
            producción.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Slide02PurposeAndCycle() {
  const [selectedStageId, setSelectedStageId] = useState<string>(LIFECYCLE_STAGES[0].id);
  const selectedStage =
    LIFECYCLE_STAGES.find((stage) => stage.id === selectedStageId) ?? LIFECYCLE_STAGES[0];

  return (
    <section aria-labelledby="slide-02-title" className="space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-500">
          <span className="font-mono text-blue-900">02</span>
          <span aria-hidden="true">·</span>
          <span>Propósito del MVP</span>
        </div>
        <h2
          id="slide-02-title"
          className="font-serif text-2xl sm:text-4xl font-medium tracking-tight text-slate-950"
        >
          Ciclo completo de segundo factor (2FA) sin terceros
        </h2>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          El MVP demuestra de extremo a extremo la emisión, generación offline y verificación
          criptográfica de códigos temporales TOTP dentro del perímetro institucional.
        </p>
      </header>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-500">
            Flujo de punta a punta resuelto por el MVP (seleccione una etapa para inspeccionar)
          </p>
          <span className="font-mono text-xs text-slate-500 tabular-nums">5 etapas integradas</span>
        </div>

        <div
          role="tablist"
          aria-label="Etapas del ciclo completo del MVP"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          {LIFECYCLE_STAGES.map((stage) => {
            const isSelected = stage.id === selectedStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStageId(stage.id)}
                className={`text-left rounded-lg border p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 ${
                  isSelected
                    ? 'border-blue-900 bg-blue-950 text-white'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-2">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-blue-200' : 'text-slate-400'
                    }`}
                  >
                    Etapa {stage.step}
                  </span>
                </div>
                <p className="text-sm font-semibold leading-snug">{stage.label}</p>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isSelected ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {stage.actor}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        aria-label={`Detalle de ${selectedStage.label}`}
        className="rounded-lg border border-slate-200 bg-slate-50/70 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-8 space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-mono font-medium text-blue-900">
              Etapa {selectedStage.step}
            </span>
            <span aria-hidden="true">·</span>
            <span>{selectedStage.actor}</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-950">{selectedStage.label}</h3>
          <p className="text-sm sm:text-base font-medium text-slate-800">{selectedStage.summary}</p>
          <p className="text-sm leading-relaxed text-slate-600">{selectedStage.detail}</p>
        </div>

        <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-6 space-y-2">
          <p className="text-xs font-medium text-slate-500">Artefacto / Garantía clave</p>
          <p className="font-mono text-sm font-medium text-slate-950 leading-relaxed">
            {selectedStage.artifact}
          </p>
          <p className="text-xs text-slate-500 pt-2">
            Secuencia oficial: [Usuario/Portal] → [Enrolamiento QR/Base32] → [Generación TOTP
            Offline (PWA)] → [Verificación + Anti-Replay + Lockout] → [Emisión y Validación de JWT
            ES256]
          </p>
        </div>
      </div>
    </section>
  );
}
