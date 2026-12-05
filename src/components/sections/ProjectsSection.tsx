import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { additionalProjects, featuredProjects } from '../../data/projects';
import { SectionFrame } from '../layout/SectionFrame';
import { EditorialReveal } from '../ui/EditorialReveal';
import { VideoStage } from '../ui/VideoStage';

export function ProjectsSection() {
  return (
    <SectionFrame
      id="projects"
      sectionNumber="02"
      sectionLabel="SELECTED PROJECTS"
      titleId="projects-heading"
      className="bg-editorial-projects"
      backgroundDecor={
        <div className="mx-auto h-full max-w-[1380px] border-x border-charcoal/[0.06]" />
      }
    >
      {/* Section Header */}
      <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <EditorialReveal>
            <h2
              id="projects-heading"
              className="text-section font-serif text-charcoal"
            >
              Systems built for{' '}
              <span className="italic text-burnt">signal, integrity,</span> and
              automation.
            </h2>
          </EditorialReveal>
        </div>

        <div className="lg:col-span-4 lg:text-right">
          <EditorialReveal delay={0.08}>
            <a
              href={profile.demoFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-charcoal/25 bg-sand px-4 py-2.5 font-sans text-sm font-medium text-charcoal transition-colors hover:border-burnt hover:text-burnt-deep"
            >
              <span>All Video Demos (Google Drive)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </EditorialReveal>
        </div>
      </div>

      {/* Alternating editorial spreads */}
      <div className="divide-y divide-charcoal/15 border-t border-charcoal/15">
        {featuredProjects.map((project, idx) => {
          const mediaOnRight = idx % 2 === 1;

          return (
            <article
              key={project.id}
              className="grid grid-cols-1 gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-start lg:gap-12"
            >
              {/* Video / Schematic Stage */}
              <div
                className={`lg:col-span-7 ${
                  mediaOnRight ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <EditorialReveal>
                  <VideoStage
                    title={project.title}
                    posterUrl={project.posterUrl}
                    posterAlt={project.posterAlt}
                    videoSrc={project.videoSrc}
                    videoDurationLabel={project.videoDurationLabel}
                    externalDemoUrl={project.externalDemoUrl}
                    externalDemoLabel={project.externalDemoLabel}
                  />
                </EditorialReveal>
              </div>

              {/* Narrative Column */}
              <div
                className={`flex flex-col justify-between lg:col-span-5 ${
                  mediaOnRight ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <EditorialReveal delay={0.06}>
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em]">
                    <span className="text-burnt-deep">
                      {project.index} · {project.category}
                    </span>
                    <span className="border border-charcoal/20 px-2.5 py-0.5 text-charcoal">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-project mt-5 font-serif-project text-charcoal">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-sans text-[15px] font-medium leading-snug text-taupe-ink">
                    {project.subtitle} · {project.roleNote}
                  </p>

                  <p className="text-body mt-6 text-charcoal/85">
                    {project.summary}
                  </p>

                  {project.highlightsLabel && (
                    <p className="mt-6 border-t border-charcoal/10 pt-6 font-mono text-[11px] uppercase tracking-[0.06em] text-burnt-deep">
                      {project.highlightsLabel}
                    </p>
                  )}

                  <ul
                    className={`space-y-3 font-sans text-[15px] leading-[1.68] text-taupe-ink ${
                      project.highlightsLabel
                        ? 'mt-3'
                        : 'mt-6 border-t border-charcoal/10 pt-6'
                    }`}
                  >
                    {project.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burnt"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Verified stack tags */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-charcoal/15 bg-sand px-2.5 py-1 font-mono text-[11px] tracking-[0.02em] text-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  {(project.externalDemoUrl || project.githubUrl || project.liveUrl) && (
                    <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-charcoal/10 pt-5 font-sans text-sm font-medium">
                      {project.externalDemoUrl && (
                        <a
                          href={project.externalDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-burnt-deep underline decoration-burnt/50 underline-offset-4 transition-colors hover:text-charcoal"
                        >
                          <span>Watch Demo (Drive)</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
                        >
                          <span>GitHub Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
                        >
                          <span>Visit Live Website</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </EditorialReveal>
              </div>

              {(project.engineeringFocus?.length ||
                project.futureDevelopment?.length) && (
                <div className="lg:col-span-12 lg:order-3">
                  <EditorialReveal delay={0.08}>
                    <div className="grid grid-cols-1 gap-8 border-t border-charcoal/10 pt-8 md:grid-cols-2 md:gap-12">
                      {project.engineeringFocus &&
                        project.engineeringFocus.length > 0 && (
                          <div>
                            <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-burnt-deep">
                              ENGINEERING FOCUS
                            </h4>
                            <ul className="mt-4 space-y-2.5 font-sans text-[15px] leading-[1.68] text-taupe-ink">
                              {project.engineeringFocus.map((item) => (
                                <li key={item} className="flex gap-3">
                                  <span
                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burnt"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      {project.futureDevelopment &&
                        project.futureDevelopment.length > 0 && (
                          <div>
                            <h4 className="font-mono text-[11px] uppercase tracking-[0.06em] text-burnt-deep">
                              FUTURE DEVELOPMENT
                            </h4>
                            <ul className="mt-4 space-y-2.5 font-sans text-[15px] leading-[1.68] text-taupe-ink">
                              {project.futureDevelopment.map((item) => (
                                <li key={item} className="flex gap-3">
                                  <span
                                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burnt"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>
                  </EditorialReveal>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Additional Web Work Strip (rendered only when separate archive entries exist) */}
      {additionalProjects.length > 0 && (
        <EditorialReveal>
          <div className="mt-8 border border-charcoal/15 bg-sand px-5 py-7 sm:px-8">
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-taupe-ink">
              ADDITIONAL WORK
            </div>
            <div className="divide-y divide-charcoal/10">
              {additionalProjects.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-4 py-2 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="font-serif text-[28px] leading-tight text-charcoal">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-burnt-deep">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-[15px] leading-relaxed text-taupe-ink">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start border border-charcoal/25 bg-ivory px-4 py-2 font-sans text-sm font-medium text-charcoal transition-colors hover:border-burnt hover:text-burnt-deep sm:self-center"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      )}
    </SectionFrame>
  );
}
