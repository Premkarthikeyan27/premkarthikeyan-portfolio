import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';

const navItems = [
  { id: 'about', num: '01', label: 'About', href: '#about' },
  { id: 'projects', num: '02', label: 'Projects', href: '#projects' },
  { id: 'skills', num: '03', label: 'Skills', href: '#skills' },
  { id: 'achievements', num: '04', label: 'Achievements', href: '#achievements' },
  { id: 'certifications', num: '05', label: 'Certifications', href: '#certifications' },
  { id: 'contact', num: '06', label: 'Contact', href: '#contact' },
] as const;

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="bg-editorial-navbar sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <a
            href="#top"
            className="group inline-flex items-center gap-3 text-ivory"
            aria-label="Premkarthikeyan R — Return to top"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-ivory/35 font-serif text-base tracking-tight text-ivory transition-colors group-hover:border-[#E3864F] group-hover:text-[#E3864F]">
              {profile.monogram}
            </span>
            <span className="hidden font-sans text-sm font-medium tracking-tight text-ivory sm:inline">
              {profile.name}
            </span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group inline-flex items-baseline gap-1.5 font-sans text-[14.5px] transition-colors hover:text-ivory ${
                    isActive ? 'font-medium text-ivory' : 'text-[#DDD6CC]'
                  }`}
                >
                  <span className="font-mono text-[11px] tabular-nums text-[#E3864F]">
                    {item.num}
                  </span>
                  <span
                    className={`underline underline-offset-4 transition-all ${
                      isActive
                        ? 'decoration-[#E3864F]'
                        : 'decoration-transparent group-hover:decoration-[#E3864F]'
                    }`}
                  >
                    {item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-ivory bg-ivory px-4 py-1.5 font-sans text-[13px] font-medium text-charcoal transition-colors hover:border-burnt hover:bg-burnt hover:text-ivory"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-burnt hover:text-burnt lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile index drawer rendered outside sticky header */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="bg-editorial-navbar fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-ivory/15 px-6 py-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="divide-y divide-ivory/10">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-baseline justify-between py-4 transition-colors hover:text-[#E3864F] ${
                    isActive ? 'text-[#E3864F]' : 'text-ivory'
                  }`}
                >
                  <span className="font-serif text-3xl">{item.label}</span>
                  <span className="font-mono text-xs tabular-nums text-burnt">
                    {item.num}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-8 space-y-3 border-t border-ivory/15 pt-6 font-sans text-sm text-[#BFB8AE]">
            <p className="font-mono text-xs uppercase tracking-[0.06em]">{profile.location}</p>
            <div className="flex flex-wrap gap-5 font-medium">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory underline underline-offset-4 hover:text-[#E3864F]"
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ivory underline underline-offset-4 hover:text-[#E3864F]"
              >
                LinkedIn ↗
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="text-ivory underline underline-offset-4 hover:text-[#E3864F]"
              >
                Email ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
