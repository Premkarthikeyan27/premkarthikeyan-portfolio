import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionFrame } from '../layout/SectionFrame';
import { EditorialReveal } from '../ui/EditorialReveal';

export function AboutSection() {
  const dossierRows = [
    { label: 'Degree', value: profile.degree },
    { label: 'Institution', value: profile.institution },
    { label: 'Expected Graduation', value: profile.expectedGraduation },
    { label: 'Academic Standing', value: `CGPA ${profile.cgpa}` },
    { label: 'Base', value: profile.location },
  ];

  return (
    <SectionFrame
      id="about"
      sectionNumber="01"
      sectionLabel="ABOUT"
      titleId="about-heading"
      className="bg-editorial-about"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left column: Portrait + academic dossier */}
        <div className="lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-24">
            <EditorialReveal>
              <figure className="border border-charcoal/20 bg-ivory">
                <div className="aspect-square w-full overflow-hidden bg-sand">
                  <img
                    src="/portrait.jpg"
                    alt="Portrait of Premkarthikeyan R, Computer Science and Engineering (Cyber Security) student, wearing glasses and a dark blazer"
                    width={1024}
                    height={1024}
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-charcoal/15 bg-ivory px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-taupe-ink">
                  <span>{profile.name}</span>
                  <span>Class of {profile.expectedGraduation}</span>
                </figcaption>
              </figure>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <dl className="divide-y divide-charcoal/15 border-y border-charcoal/15">
                {dossierRows.map((row) => (
                  <div key={row.label} className="py-3.5">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.07em] text-taupe-ink">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 font-sans text-[15px] font-medium leading-snug text-charcoal">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </EditorialReveal>
          </div>
        </div>

        {/* Right column: Editorial narrative */}
        <div className="lg:col-span-8 lg:pl-8">
          <EditorialReveal>
            <h2
              id="about-heading"
              className="text-section-lead font-serif text-charcoal"
            >
              {profile.aboutLead}
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <div className="text-body mt-10 max-w-[60ch] space-y-6 text-taupe-ink">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.14}>
            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-charcoal/15 pt-7 font-sans text-sm font-medium">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.demoFolderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-burnt-deep underline decoration-burnt/50 underline-offset-4 transition-colors hover:text-charcoal"
              >
                <span>Video Demo Folder (Drive)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </SectionFrame>
  );
}
