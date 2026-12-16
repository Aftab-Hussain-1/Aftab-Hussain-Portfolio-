interface ProjectIllustrationProps {
  variant: 'phishing' | 'booking' | 'student-db';
  title: string;
}

export function ProjectIllustration({ variant, title }: ProjectIllustrationProps) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-[#EEF2F6] dark:border-[#1D2B44] dark:bg-[#0B162C]">
      {variant === 'phishing' && (
        <svg
          role="img"
          aria-label={`Illustration for ${title}`}
          viewBox="0 0 400 300"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="400" height="300" fill="#EEF2F6" className="dark:fill-[#0B162C]" />
          <rect
            x="28"
            y="28"
            width="344"
            height="244"
            rx="10"
            fill="#FFFFFF"
            stroke="#DCE3EC"
            strokeWidth="1.5"
            className="dark:fill-[#0F182A] dark:stroke-[#1D2B44]"
          />
          <line x1="28" y1="56" x2="372" y2="56" stroke="#DCE3EC" strokeWidth="1" className="dark:stroke-[#1D2B44]" />
          {/* Suspicious URL bar */}
          <rect x="44" y="35" width="212" height="14" rx="4" fill="#FFF1F2" className="dark:fill-rose-950/50" />
          <rect x="52" y="40" width="128" height="4" rx="2" fill="#E11D48" />
          {/* Phishing Email Preview on Left */}
          <rect x="44" y="74" width="174" height="178" rx="6" fill="#F8FAFC" stroke="#DCE3EC" strokeWidth="1" className="dark:fill-[#09101E] dark:stroke-[#1D2B44]" />
          <rect x="58" y="90" width="96" height="8" rx="3" fill="#0F172A" className="dark:fill-slate-100" />
          <rect x="58" y="108" width="142" height="6" rx="2" fill="#94A3B8" className="dark:fill-slate-600" />
          <rect x="58" y="122" width="128" height="6" rx="2" fill="#CBD5E1" className="dark:fill-slate-700" />
          <rect x="58" y="144" width="146" height="42" rx="4" fill="#FFF1F2" stroke="#FECDD3" strokeWidth="1" className="dark:fill-rose-950/30 dark:stroke-rose-900" />
          <rect x="68" y="156" width="88" height="6" rx="2" fill="#E11D48" />
          <rect x="68" y="168" width="112" height="5" rx="2" fill="#FB7185" />
          <rect x="58" y="206" width="84" height="24" rx="4" fill="#0F766E" className="dark:fill-teal-500" />
          {/* Extension Risk Score Panel on Right */}
          <rect x="232" y="74" width="124" height="178" rx="6" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1" className="dark:fill-teal-950/30 dark:stroke-teal-900" />
          <path
            d="M294 90 L314 98 V114 C314 127 305 137 294 142 C283 137 274 127 274 114 V98 Z"
            fill="#0D9488"
            className="dark:fill-teal-400"
          />
          <path d="M286 115 L292 121 L303 108" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="248" y="158" width="92" height="8" rx="3" fill="#134E4A" className="dark:fill-teal-200" />
          <rect x="248" y="176" width="92" height="8" rx="4" fill="#CCFBF1" className="dark:fill-slate-800" />
          <rect x="248" y="176" width="68" height="8" rx="4" fill="#0D9488" className="dark:fill-teal-400" />
          <rect x="248" y="198" width="74" height="6" rx="2" fill="#2DD4BF" />
          <rect x="248" y="212" width="84" height="6" rx="2" fill="#5EEAD4" />
        </svg>
      )}

      {variant === 'booking' && (
        <svg
          role="img"
          aria-label={`Illustration for ${title}`}
          viewBox="0 0 400 300"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="400" height="300" fill="#EEF2F6" className="dark:fill-[#0B162C]" />
          <rect
            x="28"
            y="28"
            width="344"
            height="244"
            rx="10"
            fill="#FFFFFF"
            stroke="#DCE3EC"
            strokeWidth="1.5"
            className="dark:fill-[#0F182A] dark:stroke-[#1D2B44]"
          />
          <path d="M60 54 Q142 38 224 54" fill="none" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" className="dark:stroke-teal-400" />
          <rect x="116" y="60" width="52" height="6" rx="2" fill="#94A3B8" className="dark:fill-slate-600" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const isSelected = (row === 1 && (col === 2 || col === 3)) || (row === 2 && col === 2);
              const isTaken = (row === 0 && (col === 1 || col === 4)) || (row === 2 && col === 5);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={54 + col * 28}
                  y={88 + row * 28}
                  width="20"
                  height="20"
                  rx="4"
                  fill={isSelected ? '#0D9488' : isTaken ? '#CBD5E1' : '#F0FDFA'}
                  stroke={isSelected ? '#0F766E' : '#99F6E4'}
                  strokeWidth="1"
                  className={
                    isSelected
                      ? 'dark:fill-teal-400 dark:stroke-teal-300'
                      : isTaken
                        ? 'dark:fill-slate-700 dark:stroke-slate-600'
                        : 'dark:fill-slate-800 dark:stroke-slate-700'
                  }
                />
              );
            })
          )}
          <rect x="242" y="48" width="112" height="204" rx="8" fill="#F8FAFC" stroke="#DCE3EC" strokeWidth="1" className="dark:fill-[#09101E] dark:stroke-[#1D2B44]" />
          <rect x="256" y="66" width="78" height="10" rx="3" fill="#0F172A" className="dark:fill-slate-100" />
          <rect x="256" y="86" width="64" height="6" rx="2" fill="#94A3B8" className="dark:fill-slate-600" />
          <line x1="256" y1="108" x2="340" y2="108" stroke="#DCE3EC" strokeDasharray="3 3" strokeWidth="1.5" className="dark:stroke-slate-700" />
          <rect x="256" y="124" width="84" height="24" rx="4" fill="#F0FDFA" className="dark:fill-teal-950/40" />
          <rect x="266" y="133" width="44" height="6" rx="2" fill="#0D9488" className="dark:fill-teal-400" />
          <rect x="256" y="162" width="76" height="6" rx="2" fill="#64748B" className="dark:fill-slate-500" />
          <rect x="256" y="176" width="58" height="6" rx="2" fill="#94A3B8" className="dark:fill-slate-600" />
          <rect x="256" y="210" width="84" height="26" rx="5" fill="#0F766E" className="dark:fill-teal-500" />
        </svg>
      )}

      {variant === 'student-db' && (
        <svg
          role="img"
          aria-label={`Illustration for ${title}`}
          viewBox="0 0 400 300"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="400" height="300" fill="#EEF2F6" className="dark:fill-[#0B162C]" />
          <rect
            x="28"
            y="28"
            width="344"
            height="244"
            rx="10"
            fill="#FFFFFF"
            stroke="#DCE3EC"
            strokeWidth="1.5"
            className="dark:fill-[#0F182A] dark:stroke-[#1D2B44]"
          />
          <rect x="46" y="46" width="94" height="44" rx="6" fill="#F0FDFA" className="dark:fill-teal-950/40" />
          <rect x="58" y="58" width="42" height="8" rx="2" fill="#0D9488" className="dark:fill-teal-400" />
          <rect x="58" y="72" width="60" height="5" rx="2" fill="#2DD4BF" />

          <rect x="153" y="46" width="94" height="44" rx="6" fill="#F8FAFC" stroke="#DCE3EC" strokeWidth="1" className="dark:fill-slate-800 dark:stroke-slate-700" />
          <rect x="165" y="58" width="46" height="8" rx="2" fill="#0F172A" className="dark:fill-slate-100" />
          <rect x="165" y="72" width="56" height="5" rx="2" fill="#94A3B8" className="dark:fill-slate-500" />

          <rect x="260" y="46" width="94" height="44" rx="6" fill="#F8FAFC" stroke="#DCE3EC" strokeWidth="1" className="dark:fill-slate-800 dark:stroke-slate-700" />
          <rect x="272" y="58" width="46" height="8" rx="2" fill="#0F172A" className="dark:fill-slate-100" />
          <rect x="272" y="72" width="56" height="5" rx="2" fill="#94A3B8" className="dark:fill-slate-500" />

          <rect x="46" y="106" width="308" height="148" rx="6" fill="#F8FAFC" stroke="#DCE3EC" strokeWidth="1" className="dark:fill-[#09101E] dark:stroke-[#1D2B44]" />
          <line x1="46" y1="134" x2="354" y2="134" stroke="#DCE3EC" strokeWidth="1" className="dark:stroke-[#1D2B44]" />
          <rect x="60" y="117" width="48" height="6" rx="2" fill="#64748B" />
          <rect x="148" y="117" width="64" height="6" rx="2" fill="#64748B" />
          <rect x="266" y="117" width="46" height="6" rx="2" fill="#64748B" />

          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect x="60" y={150 + row * 34} width="64" height="7" rx="2" fill="#1E293B" className="dark:fill-slate-200" />
              <rect x="148" y={150 + row * 34} width="84" height="7" rx="2" fill="#94A3B8" className="dark:fill-slate-500" />
              <rect x="266" y={148 + row * 34} width="54" height="12" rx="3" fill="#CCFBF1" className="dark:fill-teal-950" />
              <rect x="276" y={152 + row * 34} width="34" height="4" rx="2" fill="#0D9488" className="dark:fill-teal-400" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
