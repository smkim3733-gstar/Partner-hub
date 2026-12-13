import { FileChartColumn, ExternalLink } from 'lucide-react';

// Opens the browser-only 기업가치·인증 진단 리포트 tool (public/tools/diagnosis-report.html).
// The tool keeps entered company data in the browser and sends nothing to the server.
export const DIAGNOSIS_REPORT_TOOL_PATH = '/tools/diagnosis-report.html';

export function DiagnosisReportLink() {
  return (
    <a
      href={DIAGNOSIS_REPORT_TOOL_PATH}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-blue-50 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300/40"
    >
      <FileChartColumn className="size-[18px]" aria-hidden="true" /> 진단 리포트 만들기
      <ExternalLink className="ml-auto size-3.5 opacity-70" aria-hidden="true" />
      <span className="sr-only">(새 창)</span>
    </a>
  );
}
