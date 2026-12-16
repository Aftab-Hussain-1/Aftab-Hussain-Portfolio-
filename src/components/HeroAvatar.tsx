import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function HeroAvatar() {
  const [imageError, setImageError] = useState(false);

  return (
    <figure className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D5DFEC] bg-white dark:border-[#24395E] dark:bg-[#132240]">
      <div className="relative min-h-[300px] flex-1 overflow-hidden bg-[#0B162C] sm:min-h-[360px]">
        {!imageError ? (
          <img
            src={PROFILE.portraitPath}
            alt={`${PROFILE.fullName} — ${PROFILE.designation}`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B162C] to-[#0F292E] p-8 text-center text-white">
            <ShieldCheck className="h-12 w-12 text-teal-400" />
            <p className="mt-3 font-display text-lg font-bold">{PROFILE.fullName}</p>
            <p className="mt-1 text-xs text-slate-300">{PROFILE.designation}</p>
          </div>
        )}
      </div>

      {/* Unboxed editorial caption footer inside frame */}
      <figcaption className="flex items-center justify-between gap-4 border-t border-[#D5DFEC] px-6 py-4 text-xs text-slate-600 dark:border-[#24395E] dark:text-slate-300">
        <span className="font-medium text-slate-900 dark:text-slate-100">{PROFILE.fullName}</span>
        <span className="font-mono tabular-nums">{PROFILE.location}</span>
      </figcaption>
    </figure>
  );
}
