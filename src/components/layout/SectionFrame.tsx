import type { ReactNode } from 'react';

interface SectionFrameProps {
  id: string;
  sectionNumber: string;
  sectionLabel: string;
  titleId: string;
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
  backgroundDecor?: ReactNode;
}

export function SectionFrame({
  id,
  sectionNumber,
  sectionLabel,
  titleId,
  children,
  className = '',
  tone = 'light',
  backgroundDecor,
}: SectionFrameProps) {
  const isDark = tone === 'dark';

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative scroll-mt-20 overflow-x-clip border-t py-20 md:py-28 lg:py-32 ${
        isDark ? 'border-ivory/15 text-ivory' : 'border-charcoal/15 text-charcoal'
      } ${className}`}
    >
      {backgroundDecor && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          {backgroundDecor}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <div
          className={`mb-12 flex items-center justify-between border-b pb-4 md:mb-16 ${
            isDark ? 'border-ivory/15' : 'border-charcoal/10'
          }`}
        >
          <p
            className={`font-mono text-xs uppercase tracking-[0.08em] ${
              isDark ? 'text-[#E3864F]' : 'text-burnt-deep'
            }`}
          >
            <span className="tabular-nums">{sectionNumber}</span>
            <span
              className={`mx-2 ${isDark ? 'text-ivory/35' : 'text-warm-grey'}`}
              aria-hidden="true"
            >
              /
            </span>
            <span className={isDark ? 'text-ivory' : 'text-charcoal'}>
              {sectionLabel}
            </span>
          </p>
          <span
            className={`hidden font-mono text-[11px] uppercase tracking-[0.08em] sm:inline ${
              isDark ? 'text-[#BFB8AE]' : 'text-taupe-ink'
            }`}
            aria-hidden="true"
          >
            PREMKARTHIKEYAN R
          </span>
        </div>
        {children}
      </div>
    </section>
  );
}
