import { HUE_LOGO_URL, UI_COPY } from '../data/hueData';
import type { Lang, ScreenId } from '../types/hue';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  lang: Lang;
  onNavigate: (screen: ScreenId) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const copy = UI_COPY[lang];

  return (
    <footer id="lien-he" className="bg-light-primary text-light-on-primary border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-gutter-md text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-gold rounded"
        >
          <ResilientImage
            src={HUE_LOGO_URL}
            alt="HUE TRAVEL"
            fallbackLabel="HT"
            className="w-12 h-12 rounded object-cover border border-royal-gold shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-on-primary">{copy.footerBrand}</span>
            <span className="font-body text-body-sm text-light-on-primary-container">{copy.footerSubtitle}</span>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          <a
            href="mailto:hello@huetravel.vn"
            className="font-body text-body-sm text-light-on-primary-container hover:text-royal-gold transition-colors"
          >
            {copy.officeEmail}
          </a>
          <a
            href="tel:+842343821993"
            className="font-body text-body-sm text-light-on-primary-container hover:text-royal-gold transition-colors tabular-nums"
          >
            {copy.officeHotline}
          </a>
        </div>
      </div>
    </footer>
  );
}
