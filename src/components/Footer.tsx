import type { MouseEvent } from 'react';
import { Instagram, Mail, Phone, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../data/siteConfig';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
] as const;

interface FooterProps {
  onNavigateSection?: (sectionId: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const hasInstagram = Boolean(SITE_CONFIG.contact.instagramUrl.trim());
  const hasYoutube = Boolean(SITE_CONFIG.contact.youtubeUrl.trim());

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const sectionId = href.slice(1);
    if (onNavigateSection) {
      onNavigateSection(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[#292929] bg-[#0D0D0D]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:py-14 sm:px-8 lg:px-10">
        <div className="grid gap-7 sm:gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-3"
              aria-label="Purab — Back to top"
            >
              <BrandLogo className="h-9 w-9" />
              <span className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
              {SITE_CONFIG.roleTitle}. {SITE_CONFIG.mainTagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-[#A3A3A3] transition-colors hover:text-[#B8FF32]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
              Contact
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex items-center gap-2.5 text-sm text-[#A3A3A3] tabular-nums transition-colors hover:text-[#B8FF32]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#B8FF32]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.emailHref}
                className="flex items-center gap-2.5 text-sm text-[#A3A3A3] transition-colors hover:text-[#B8FF32]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#B8FF32]" aria-hidden="true" />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </a>
            </div>

            {/* Social Links (Configurable Placeholders) */}
            <div className="mt-6 flex items-center gap-3">
              {hasInstagram ? (
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#151515] text-white transition-colors hover:border-[#B8FF32] hover:text-[#B8FF32]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="Instagram URL not configured yet — update src/data/siteConfig.ts"
                  aria-label="Instagram link placeholder"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#151515] text-[#737373] cursor-not-allowed"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </span>
              )}

              {hasYoutube ? (
                <a
                  href={SITE_CONFIG.contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#151515] text-white transition-colors hover:border-[#B8FF32] hover:text-[#B8FF32]"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  title="YouTube URL not configured yet — update src/data/siteConfig.ts"
                  aria-label="YouTube link placeholder"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292929] bg-[#151515] text-[#737373] cursor-not-allowed"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 flex flex-col gap-2 sm:gap-3 border-t border-[#292929] pt-5 sm:pt-7 text-xs text-[#A3A3A3] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Purab. All Rights Reserved.</p>
          <p>Designed for visual clarity &amp; storytelling.</p>
        </div>
      </div>
    </footer>
  );
}
