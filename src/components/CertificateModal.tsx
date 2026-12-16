import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { CertificateItem } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate || !certificate.imagePath) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-[#1D2B44] dark:bg-[#132240]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-[#1D2B44]">
          <div>
            <h3
              id="certificate-modal-title"
              className="font-display text-base font-bold text-slate-950 dark:text-white"
            >
              {certificate.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {certificate.issuer}
              {certificate.period ? ` · ${certificate.period}` : ''}
              {certificate.credentialId ? ` · ${certificate.credentialId}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 dark:border-[#1D2B44] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="bg-[#EEF2F6] p-4 dark:bg-[#060B14] sm:p-6">
          <img
            src={certificate.imagePath}
            alt={`${certificate.title} issued by ${certificate.issuer}`}
            referrerPolicy="no-referrer"
            className="mx-auto max-h-[70vh] w-auto rounded-lg border border-slate-200 object-contain shadow-sm dark:border-[#1D2B44]"
          />
        </div>
      </div>
    </div>
  );
}
