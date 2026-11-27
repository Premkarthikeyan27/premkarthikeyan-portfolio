import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../../data/profile';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-editorial-hero relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip pb-10 pt-10 md:pb-14 md:pt-14"
    >
      {/* Atmospheric blurred dune texture (/images/hero-dunes.jpg), top navbar dissolve, & bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="hero-sand-layer absolute inset-0"
          style={{ backgroundImage: "url('/images/hero-dunes.jpg')" }}
        />
        <div className="hero-ivory-wash absolute inset-0" />
        {/* Seamless 150px atmospheric transition dissolving the dark grid navbar into warm ivory */}
        <div className="hero-navbar-blend-wash absolute -top-6 -left-6 -right-6 h-[175px]" />
        <div className="hero-navbar-blend-grid absolute top-0 left-0 right-0 h-[110px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-14">
        {/* Top edition strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal/15 pb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-charcoal">
          <span>{profile.disciplineLabel}</span>
          <span className="text-burnt-deep">{profile.editionLabel}</span>
        </div>

        {/* Asymmetric 12-column editorial cover */}
        <div className="my-auto grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:items-end lg:gap-12 lg:py-16">
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 font-mono text-xs uppercase tracking-[0.08em] text-taupe-ink"
            >
              {profile.name} · {profile.location}
            </motion.p>

            <h1 id="hero-heading" className="text-hero font-serif text-charcoal">
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {profile.headlineLines[0]}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="block italic text-burnt"
              >
                {profile.headlineLines[1]}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {profile.headlineLines[2]}
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-end space-y-6 border-t border-charcoal/15 pt-7 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 xl:col-span-4"
          >
            <p className="text-body max-w-md text-taupe-ink">
              {profile.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 font-sans text-sm font-medium text-ivory transition-colors hover:bg-burnt"
              >
                <span>Selected Projects</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/30 px-5 py-2.5 font-sans text-sm font-medium text-charcoal transition-colors hover:border-burnt hover:text-burnt-deep"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 font-sans text-sm font-medium">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1 text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:text-burnt-deep hover:decoration-burnt"
              >
                <span>Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom metadata bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/15 pt-4 font-mono text-[11px] uppercase tracking-[0.07em] text-taupe-ink">
          <span>
            {profile.institution} · Expected {profile.expectedGraduation}
          </span>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-charcoal transition-colors hover:text-burnt-deep"
          >
            <span>Scroll to Index</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
