import { useState } from 'react';
import { HUE_LOGO_URL, UI_COPY } from '../data/hueData';
import type { Lang, ScreenId } from '../types/hue';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  itineraryCount: number;
}

export function Header({
  lang,
  onToggleLang,
  activeScreen,
  onNavigate,
  itineraryCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[lang];

  const navItems: { id: ScreenId; label: string }[] = [
    { id: 'heritage', label: copy.navHeritage },
    { id: 'experiences', label: copy.navExperiences },
    { id: 'itinerary', label: copy.navItinerary },
    { id: 'contact', label: copy.navContact },
  ];

  const handleNavClick = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded cursor-pointer shrink-0"
        >
          <ResilientImage
            src={HUE_LOGO_URL}
            alt="Logo HUE TRAVEL"
            fallbackLabel="HT"
            className="w-11 h-11 rounded object-cover border border-light-outline-variant shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-primary tracking-wide whitespace-nowrap">
              {copy.brandName}
            </span>
            <span className="hidden sm:block font-label text-label-sm text-light-secondary whitespace-nowrap">
              {copy.brandTagline}
            </span>
          </div>
        </button>

        <nav aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'} className="hidden md:flex items-center gap-gutter-xl">
          {navItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                  isActive
                    ? 'text-light-primary border-b-2 border-light-primary pb-0.5'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                {item.label}
                {item.id === 'itinerary' && itineraryCount > 0 ? (
                  <span className="ml-1.5 font-mono text-label-sm text-light-secondary tabular-nums">
                    ({itineraryCount})
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'vi' ? 'Chuyển ngôn ngữ sang tiếng Anh' : 'Switch language to Vietnamese'}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-1.5 font-label text-label-md text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
              language
            </span>
            <span>{copy.langLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('itinerary')}
            className="inline-flex items-center justify-center rounded bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{copy.ctaBook}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'vi' ? 'Điều hướng di động' : 'Mobile navigation'}
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {navItems.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`py-gutter-xs text-left font-label text-label-lg cursor-pointer ${
                    isActive ? 'text-light-primary' : 'text-light-on-surface hover:text-light-primary'
                  }`}
                >
                  {item.label}
                  {item.id === 'itinerary' && itineraryCount > 0 ? (
                    <span className="ml-1.5 font-mono text-label-sm text-light-secondary tabular-nums">
                      ({itineraryCount})
                    </span>
                  ) : null}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onToggleLang}
              className="mt-1 inline-flex items-center gap-1.5 self-start rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-1.5 font-label text-label-md text-light-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
                language
              </span>
              <span>{copy.langLabel}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
