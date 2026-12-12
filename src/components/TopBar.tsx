import { BrandLogo, BookingButton } from './BrandMark';
import { NAV_LINKS, SITE } from '../data/siteContent';

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F2A22]/92 backdrop-blur-md border-b border-[#F4F2EC]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <a
          href="#top"
          aria-label={SITE.businessName}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg"
        >
          <BrandLogo tone="light" size="sm" />
        </a>

        <nav
          aria-label="Page sections"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#F4F2EC]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#F4F2EC] transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="shrink-0">
          <BookingButton label={SITE.topBarCtaLabel} size="sm" />
        </div>
      </div>
    </header>
  );
}
