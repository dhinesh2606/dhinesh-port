import React from 'react';
import {
  X,
  Award,
  ExternalLink,
  Calendar,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const CertificateModal: React.FC = () => {
  const { selectedCertificate, setSelectedCertificate } = usePortfolio();

  if (!selectedCertificate) return null;

  return (
    <div
      id="cert-modal-backdrop"
      onClick={() => setSelectedCertificate(null)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        id="cert-modal-content"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl rounded-3xl bg-white dark:bg-[#090d1f] border border-slate-200 dark:border-cyan-500/30 text-slate-900 dark:text-white shadow-2xl p-6 sm:p-8 animate-in zoom-in-95 duration-200"
      >
        <button
          onClick={() => setSelectedCertificate(null)}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3.5 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-500 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>OFFICIALLY VERIFIED CREDENTIAL</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {selectedCertificate.title}
            </h3>
            <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
              {selectedCertificate.issuingOrganization}
            </p>
          </div>
        </div>

        <div className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-xs font-mono mb-6">
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Issue Date:</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {selectedCertificate.issueDate}
            </span>
          </div>
          {selectedCertificate.expirationDate && (
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Valid Through:</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {selectedCertificate.expirationDate}
              </span>
            </div>
          )}
          {selectedCertificate.credentialId && (
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Credential ID:</span>
              <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                {selectedCertificate.credentialId}
              </span>
            </div>
          )}
        </div>

        {selectedCertificate.skillsCovered && selectedCertificate.skillsCovered.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Assessed Domains:
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedCertificate.skillsCovered.map((s, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          {selectedCertificate.credentialUrl && (
            <a
              href={selectedCertificate.credentialUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 shadow-md shadow-cyan-500/20"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Verify at Issuing Authority</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
