import { Printer } from 'lucide-react';
import { Slide01Cover, Slide02PurposeAndCycle } from './slides/CoverAndPurposeSlides';
import {
  Slide03CryptoCore,
  Slide04BackendApi,
  Slide05SecurityAndPrivacy,
  Slide06ClientPwa,
} from './slides/TechnicalScopeSlides';
import {
  Slide07OrchestrationAndRun,
  Slide08ScopeAndPhaseTwo,
  Slide09AcceptanceAndDemo,
} from './slides/OperationsAndRoadmapSlides';

interface ExecutiveDossierViewProps {
  onBackToSlides: () => void;
}

export function ExecutiveDossierView({ onBackToSlides }: ExecutiveDossierViewProps) {
  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-8 py-8 sm:py-10 space-y-12">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="font-mono text-xs text-blue-900">Vista completa para lectura o impresión</p>
          <p className="text-sm text-slate-600">
            Las 9 diapositivas integradas en un único documento ejecutivo continuo.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Imprimir / Exportar PDF</span>
          </button>
          <button
            type="button"
            onClick={onBackToSlides}
            className="rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            Volver a diapositivas
          </button>
        </div>
      </div>

      <div className="space-y-16">
        <div className="print-break-after">
          <Slide01Cover isDossier />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide02PurposeAndCycle />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide03CryptoCore />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide04BackendApi />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide05SecurityAndPrivacy />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide06ClientPwa />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide07OrchestrationAndRun />
        </div>
        <div className="border-t border-slate-200 pt-12 print-break-after">
          <Slide08ScopeAndPhaseTwo />
        </div>
        <div className="border-t border-slate-200 pt-12">
          <Slide09AcceptanceAndDemo />
        </div>
      </div>
    </div>
  );
}
