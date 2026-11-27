import { skillGroups } from '../../data/skills';
import { SectionFrame } from '../layout/SectionFrame';
import { EditorialReveal } from '../ui/EditorialReveal';

export function SkillsSection() {
  return (
    <SectionFrame
      id="skills"
      sectionNumber="03"
      sectionLabel="TECHNICAL SKILLS"
      titleId="skills-heading"
      className="bg-editorial-skills"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <EditorialReveal>
            <h2
              id="skills-heading"
              className="text-section font-serif text-charcoal"
            >
              Verified stack &amp;{' '}
              <span className="italic text-burnt">core</span> foundations.
            </h2>
            <p className="text-body mt-5 max-w-sm text-taupe-ink">
              Technologies, frameworks, and security fundamentals actively applied
              across my engineering builds, labs, and CTF work.
            </p>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-charcoal/15 border border-charcoal/15 bg-sand">
            {skillGroups.map((group, idx) => (
              <EditorialReveal key={group.category} delay={idx * 0.04}>
                <div className="grid grid-cols-1 gap-4 px-5 py-6 sm:grid-cols-12 sm:items-baseline sm:px-7 sm:py-7">
                  <div className="flex items-baseline gap-3.5 sm:col-span-5">
                    <span className="font-mono text-xs tabular-nums text-burnt-deep">
                      {group.index}
                    </span>
                    <h3 className="font-serif text-[26px] leading-tight text-charcoal sm:text-[28px]">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 border-charcoal/10 sm:col-span-7 sm:border-l sm:pl-6">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-2 font-sans text-[15px] leading-relaxed text-charcoal sm:text-base"
                      >
                        <span
                          className="h-1 w-1 rounded-full bg-burnt/80"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
