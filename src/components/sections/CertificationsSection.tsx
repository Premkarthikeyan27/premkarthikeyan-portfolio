import { ArrowUpRight } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { SectionFrame } from '../layout/SectionFrame';
import { EditorialReveal } from '../ui/EditorialReveal';

export function CertificationsSection() {
  return (
    <SectionFrame
      id="certifications"
      sectionNumber="05"
      sectionLabel="CERTIFICATIONS"
      titleId="certifications-heading"
      className="bg-editorial-certifications"
      backgroundDecor={
        <div className="mx-auto hidden h-full max-w-[1380px] px-5 sm:px-8 lg:block lg:px-14">
          <div className="h-full w-1/3 border-r border-burnt/10" />
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <EditorialReveal>
            <h2
              id="certifications-heading"
              className="text-section font-serif text-charcoal"
            >
              Completed courses &amp;{' '}
              <span className="italic text-burnt">credentials</span>.
            </h2>
            <p className="text-body mt-5 max-w-sm text-taupe-ink">
              Formal coursework completed through Cisco and NPTEL, alongside
              completed Forage job simulations.
            </p>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-charcoal/15 border border-charcoal/15 bg-ivory/85">
            {certifications.map((cert, idx) => {
              const hasActivities = Boolean(cert.activities?.length);

              return (
                <EditorialReveal
                  key={`${cert.issuer}-${cert.title}`}
                  delay={idx * 0.04}
                >
                  <div
                    className={`grid grid-cols-1 gap-4 px-5 py-6 sm:grid-cols-12 sm:px-7 ${
                      hasActivities ? 'sm:items-start' : 'sm:items-center'
                    }`}
                  >
                    <div
                      className={`flex items-baseline gap-3 sm:col-span-3 ${
                        hasActivities ? 'sm:pt-1.5' : ''
                      }`}
                    >
                      <span className="shrink-0 font-mono text-xs tabular-nums text-burnt-deep">
                        {cert.index}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.06em] text-charcoal">
                        {cert.issuer}
                      </span>
                    </div>

                    <div className="sm:col-span-6">
                      <h3 className="font-serif text-[24px] leading-[1.2] text-charcoal sm:text-[26px]">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 font-sans text-sm leading-relaxed text-taupe-ink">
                        {cert.completionNote}
                        {cert.completionDate
                          ? ` · Completed ${cert.completionDate}`
                          : ''}
                      </p>

                      {cert.activities && cert.activities.length > 0 && (
                        <ul className="mt-3 space-y-1.5 border-t border-charcoal/10 pt-3 font-sans text-sm leading-relaxed text-taupe-ink">
                          {cert.activities.map((activity) => (
                            <li
                              key={activity}
                              className="flex items-start gap-2.5"
                            >
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-burnt/80"
                                aria-hidden="true"
                              />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div
                      className={`sm:col-span-3 sm:text-right ${
                        hasActivities ? 'sm:pt-1' : ''
                      }`}
                    >
                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-sans text-sm font-medium text-burnt-deep underline underline-offset-4 hover:text-charcoal"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-block border border-charcoal/15 bg-sand px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-taupe-ink">
                          {cert.kindLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
