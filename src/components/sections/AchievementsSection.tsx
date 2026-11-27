import { ArrowUpRight } from 'lucide-react';
import { achievements } from '../../data/achievements';
import { SectionFrame } from '../layout/SectionFrame';
import { EditorialReveal } from '../ui/EditorialReveal';

export function AchievementsSection() {
  return (
    <SectionFrame
      id="achievements"
      sectionNumber="04"
      sectionLabel="ACHIEVEMENTS"
      titleId="achievements-heading"
      className="bg-editorial-achievements"
      backgroundDecor={
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="190"
            cy="520"
            r="260"
            stroke="#242321"
            strokeOpacity="0.06"
            strokeWidth="1"
          />
          <circle
            cx="190"
            cy="520"
            r="175"
            stroke="#C66A35"
            strokeOpacity="0.11"
            strokeDasharray="4 6"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="520"
            x2="520"
            y2="520"
            stroke="#242321"
            strokeOpacity="0.045"
            strokeWidth="1"
          />
        </svg>
      }
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <EditorialReveal>
            <h2
              id="achievements-heading"
              className="text-section font-serif text-charcoal"
            >
              Competitions &amp;{' '}
              <span className="italic text-burnt">field</span> milestones.
            </h2>
            <p className="text-body mt-5 max-w-sm text-taupe-ink">
              Capture The Flag placements and collaborative hackathon engineering
              contributions.
            </p>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-8">
          <ol className="divide-y divide-charcoal/15 border border-charcoal/15 bg-ivory/75">
            {achievements.map((item, idx) => (
              <li key={item.title}>
                <EditorialReveal delay={idx * 0.05}>
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} — ${item.linkLabel} on LinkedIn`}
                    className="group grid grid-cols-1 gap-4 px-5 py-8 transition-colors hover:bg-ivory sm:grid-cols-12 sm:items-start sm:px-7"
                  >
                    <div className="flex items-baseline gap-3 sm:col-span-4">
                      <span className="font-mono text-xs tabular-nums text-burnt-deep">
                        {item.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-taupe-ink">
                        {item.context}
                      </span>
                    </div>

                    <div className="sm:col-span-6">
                      <h3 className="font-serif text-[26px] leading-[1.15] text-charcoal transition-colors group-hover:text-burnt-deep sm:text-[28px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-[15px] leading-[1.68] text-taupe-ink">
                        {item.description}
                      </p>
                    </div>

                    <div className="sm:col-span-2 sm:text-right">
                      <span className="inline-flex items-center gap-1 font-sans text-sm font-medium text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors group-hover:text-burnt-deep group-hover:decoration-burnt">
                        <span>{item.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                </EditorialReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionFrame>
  );
}
