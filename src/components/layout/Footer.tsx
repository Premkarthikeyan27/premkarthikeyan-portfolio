import { profile } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-ivory/15 bg-charcoal py-10 text-[#BFB8AE]">
      <div className="mx-auto flex max-w-[1380px] flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14">
        <p className="font-mono text-xs tracking-[0.04em]">
          © 2026 {profile.name} · {profile.location}
        </p>
        <p className="font-sans text-xs">
          Built with React, TypeScript &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
