/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { ExternalLink, FileSpreadsheet, X, Check, BookOpen, ArrowRight } from 'lucide-react';

const GUMROAD_BASE_URL = 'https://theseusworkshop.com/l/prkvr';
const UTM_BASE = 'utm_source=github_pages&utm_medium=web_demo&utm_campaign=boq_estimator';

export const FUNNEL_LINKS = {
  githubRepo: 'https://github.com/HyVoid/construction-estimating',
  topBar: `${GUMROAD_BASE_URL}?${UTM_BASE}&utm_content=top_bar`,
  resultBanner: `${GUMROAD_BASE_URL}?${UTM_BASE}&utm_content=result_banner`,
  exportModal: `${GUMROAD_BASE_URL}?${UTM_BASE}&utm_content=export_modal`,
  footerSeo: `${GUMROAD_BASE_URL}?${UTM_BASE}&utm_content=footer_seo`,
} as const;

export type ExcelExportTrigger = 'procore_wbs' | 'cost_library';

interface ExcelExportModalProps {
  isOpen: boolean;
  triggerSource: ExcelExportTrigger | null;
  onClose: () => void;
}

export const ExcelExportModal: React.FC<ExcelExportModalProps> = ({
  isOpen,
  triggerSource,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const contextTag =
    triggerSource === 'procore_wbs'
      ? 'Procore WBS Export (.xlsx)'
      : 'Offline Cost Library (.xlsx)';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#051C2C]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="excel-export-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[500px] bg-white rounded-xl border border-neutral-200 shadow-lg overflow-hidden animate-fadeup"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Accent Strip */}
        <div className="bg-[#051C2C] px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <FileSpreadsheet className="w-4 h-4 text-[#93B4FF]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em]">
              Theseus Workshop · {contextTag}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white/70 hover:text-white transition-colors cursor-pointer p-0.5 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div>
            <h2
              id="excel-export-modal-title"
              className="font-heading text-[24px] leading-snug font-semibold text-[#051C2C] tracking-[-0.02em]"
            >
              Export to Excel and keep your pricing library offline
            </h2>
            <p className="mt-2 text-[13px] text-neutral-600 leading-relaxed">
              The free web sandbox is built for quick logic checks. For live client tenders, use the
              local Excel Workbench to store your company rates permanently and keep bid margins off
              the cloud.
            </p>
          </div>

          <ul className="space-y-2.5 bg-[#F5F5F2] border border-neutral-200/80 rounded-lg p-4 text-[12.5px] text-[#051C2C]">
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#2251FF] shrink-0 mt-0.5" />
              <span>
                8 linked tabs covering Cost Library, Assemblies, BOQ Mapping, and Tender Dashboard
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#2251FF] shrink-0 mt-0.5" />
              <span>Auto-generated WBS budget breakdown ready for Procore import</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#2251FF] shrink-0 mt-0.5" />
              <span>Macro-free .xlsx file for Excel 365 and Excel 2021+ (one-time purchase)</span>
            </li>
          </ul>

          <div className="space-y-2.5 pt-1">
            <a
              href={FUNNEL_LINKS.exportModal}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#2251FF] hover:bg-[#1A42D9] text-white text-[13px] font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <span>Get the Full Excel Workbench</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full px-4 py-2 text-[12.5px] font-semibold text-neutral-600 hover:text-[#051C2C] hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
            >
              Keep testing in browser
            </button>

            <p className="text-center text-[11px] text-neutral-500 pt-0.5">
              Instant download on Theseus Workshop. 30-day no-questions-asked refund.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PostCalculationBannerProps {
  onOpenExcelModal: (trigger: ExcelExportTrigger) => void;
}

export const PostCalculationBanner: React.FC<PostCalculationBannerProps> = ({
  onOpenExcelModal,
}) => {
  return (
    <aside
      aria-label="Offline Excel Workbench upgrade"
      className="bg-white border border-neutral-200 border-l-[3px] border-l-[#2251FF] rounded-xl p-6 shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#2251FF]">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Offline Excel Workbench · Theseus Workshop</span>
          </div>
          <h2 className="font-heading text-[22px] font-semibold text-[#051C2C] tracking-[-0.02em]">
            Need to price a full client BOQ and keep your cost rates?
          </h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            This browser sandbox stores changes only in local browser cache (not portable across
            devices and cleared when browser storage resets). The offline Excel Workbench saves your
            unit rate library locally in an <span className="font-mono text-[12px] text-[#051C2C]">.xlsx</span>{' '}
            file, maps unlimited BOQ rows automatically, and builds Procore-ready WBS budgets across
            8 pre-built tabs.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenExcelModal('procore_wbs')}
              className="px-3.5 py-2.5 border border-neutral-300 hover:border-[#051C2C] text-[12px] font-semibold text-[#051C2C] rounded-lg transition-colors cursor-pointer"
            >
              Preview Excel Specs
            </button>
            <a
              href={FUNNEL_LINKS.resultBanner}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2251FF] hover:bg-[#1A42D9] text-white text-[13px] font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <span>Get the Offline Excel Workbench</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <p className="text-[11px] text-neutral-500">
            One-time payment. Works in Excel 365 &amp; 2021+. 30-day money-back guarantee.
          </p>
        </div>
      </div>
    </aside>
  );
};

export const SeoGuideSection: React.FC = () => {
  return (
    <section
      aria-labelledby="how-it-works"
      className="bg-white border border-neutral-200/80 rounded-xl p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Column 1: Calculation Methodology */}
        <div className="space-y-3">
          <h2
            id="how-it-works"
            className="font-heading text-[22px] font-semibold text-[#051C2C] tracking-[-0.02em]"
          >
            How this construction BOQ calculator works
          </h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            Most small contractors price tenders with flat lump-sum rates. When concrete, steel, or
            crew costs shift, flat rates hide where profit disappears. This calculator splits each
            construction assembly into four direct cost drivers: materials, labor, equipment, and
            subcontractors.
          </p>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            It then applies your site overhead and risk allowance to the direct cost base before
            calculating your target profit margin. You see your break-even cost and final tender
            unit rate side by side before submitting a bid.
          </p>
        </div>

        {/* Column 2: Sandbox vs Offline Excel Comparison */}
        <div className="space-y-3">
          <h2 className="font-heading text-[22px] font-semibold text-[#051C2C] tracking-[-0.02em]">
            Browser sandbox vs. offline Excel Workbench
          </h2>
          <ul className="space-y-2.5 text-[13px] text-neutral-600 leading-relaxed list-disc pl-5">
            <li>
              <strong className="text-[#051C2C]">Free browser sandbox (this page):</strong> Test
              assembly math, try sample BOQ items, and check how overhead and margin changes affect
              a bid. Data stays in your current browser&apos;s local storage for temporary testing.
            </li>
            <li>
              <strong className="text-[#051C2C]">Offline Excel Workbench (one-time purchase):</strong>{' '}
              Store your own historical cost library permanently on your computer, price
              multi-hundred-row client BOQs without writing formulas, and export component budgets
              in Procore WBS format.
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Audit & Cross-Domain Trust Strip */}
      <div className="pt-4 border-t border-neutral-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-neutral-600">
        <p className="flex items-start sm:items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#051C2C] shrink-0 mt-0.5 sm:mt-0" />
          <span>
            Want to audit the underlying Excel formulas and see a worked 1,000 m&sup2; concrete slab
            example first?{' '}
            <a
              href={FUNNEL_LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#051C2C] underline decoration-neutral-300 hover:decoration-[#2251FF] hover:text-[#2251FF] transition-colors"
            >
              Read the full technical guide on GitHub
            </a>{' '}
            or{' '}
            <a
              href={FUNNEL_LINKS.footerSeo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2251FF] underline decoration-[#2251FF]/40 hover:decoration-[#2251FF] transition-colors"
            >
              get the offline Excel Workbench on Theseus Workshop
            </a>
            .
          </span>
        </p>
      </div>
    </section>
  );
};
