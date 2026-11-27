import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { SectionFrame } from '../layout/SectionFrame';
import { CopyEmailButton } from '../ui/CopyEmailButton';
import { EditorialReveal } from '../ui/EditorialReveal';

export function ContactSection() {
  return (
    <SectionFrame
      id="contact"
      sectionNumber="06"
      sectionLabel="CONTACT"
      titleId="contact-heading"
      tone="dark"
      className="bg-editorial-contact"
    >
      <div className="space-y-16">
        {/* Oversized Editorial Dispatch */}
        <EditorialReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h2
                id="contact-heading"
                className="text-section font-serif text-ivory"
              >
                Open to engineering collaborations, internships, and{' '}
                <span className="italic text-[#E3864F]">security research.</span>
              </h2>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-serif text-2xl leading-snug text-ivory underline decoration-burnt decoration-1 underline-offset-8 transition-colors hover:text-[#E3864F] sm:break-normal sm:text-[32px]"
                >
                  {profile.email}
                </a>
                <CopyEmailButton email={profile.email} tone="dark" />
              </div>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-burnt px-6 py-3 font-sans text-sm font-medium text-ivory transition-colors hover:bg-[#D87942]"
              >
                <span>Open Resume (PDF)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </EditorialReveal>

        {/* 3-Column Colophon Directory */}
        <EditorialReveal delay={0.08}>
          <div className="grid grid-cols-1 gap-10 border-t border-ivory/15 pt-10 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#BFB8AE]">
                DIRECT CHANNELS
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-[15px]">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 text-ivory underline decoration-ivory/30 underline-offset-4 hover:text-[#E3864F] hover:decoration-burnt"
                  >
                    <span>Email Dispatch</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory underline decoration-ivory/30 underline-offset-4 hover:text-[#E3864F] hover:decoration-burnt"
                  >
                    <span>GitHub · Premkarthikeyan27</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory underline decoration-ivory/30 underline-offset-4 hover:text-[#E3864F] hover:decoration-burnt"
                  >
                    <span>LinkedIn · premkarthikeyanr</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#BFB8AE]">
                DEMONSTRATIONS &amp; DOCUMENTS
              </h3>
              <ul className="mt-4 space-y-3 font-sans text-[15px]">
                <li>
                  <a
                    href={profile.demoFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory underline decoration-ivory/30 underline-offset-4 hover:text-[#E3864F] hover:decoration-burnt"
                  >
                    <span>Google Drive Video Demos</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory underline decoration-ivory/30 underline-offset-4 hover:text-[#E3864F] hover:decoration-burnt"
                  >
                    <span>Resume (PDF)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#BFB8AE]">
                ACADEMIC BASE
              </h3>
              <p className="mt-4 font-sans text-[15px] font-medium leading-relaxed text-ivory">
                {profile.institution}
              </p>
              <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[#C8C1B6]">
                {profile.degree} · Class of {profile.expectedGraduation}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.06em] text-[#BFB8AE]">
                {profile.location}
              </p>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </SectionFrame>
  );
}
