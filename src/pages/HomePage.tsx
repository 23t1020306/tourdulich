import { ResilientImage } from '../components/ResilientImage';
import { EXPERIENCES, HERITAGE_SITES, IMAGES, formatVnd, tText } from '../data/hueData';
import type { Lang, ScreenId } from '../types/hue';

interface HomePageProps {
  lang: Lang;
  onNavigate: (screen: ScreenId) => void;
  onAddToItinerary: (id: string, kind: 'heritage' | 'experience') => void;
  selectedIds: Set<string>;
}

export function HomePage({ lang, onNavigate, onAddToItinerary, selectedIds }: HomePageProps) {
  const featuredSites = HERITAGE_SITES.slice(0, 3);
  const featuredExp = EXPERIENCES[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section pb-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center gap-gutter-md">
            <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
              {lang === 'vi' ? 'CỐ ĐÔ HUẾ · DI SẢN UNESCO' : 'IMPERIAL CITY OF HUE · UNESCO HERITAGE'}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              {lang === 'vi'
                ? 'Hành trình Trầm mặc Giữa Lòng Cố đô'
                : 'Quiet Imperial Journeys Along the Perfume River'}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {lang === 'vi'
                ? 'Khám phá Hoàng thành triều Nguyễn, lăng tẩm uy nghi, thuyền rồng Sông Hương và ẩm thực cung đình cùng đội ngũ tư vấn bản địa tại Huế.'
                : 'Explore Nguyen Dynasty citadels, serene royal tombs, private dragon boats, and ancestral court dining curated by our local Hue concierge.'}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('itinerary')}
                className="inline-flex items-center justify-center rounded bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'vi' ? 'Thiết kế lịch trình' : 'Build your itinerary'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'vi' ? 'Liên hệ tư vấn' : 'Contact concierge'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
              <ResilientImage
                src={IMAGES.heroCitadel}
                alt={lang === 'vi' ? 'Ngọ Môn Đại Nội Huế lúc bình minh' : 'Ngo Mon Gate at Hue Imperial Citadel at sunrise'}
                fallbackLabel="Đại Nội Huế"
                className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        {/* Concise Key Facts Row */}
        <div className="mt-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-md border-t border-light-outline-variant pt-gutter-lg">
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-headline-md text-light-primary tabular-nums">1802–1945</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {lang === 'vi' ? 'Kinh đô Triều Nguyễn' : 'Nguyen Dynasty Capital'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-headline-md text-light-primary tabular-nums">7 {lang === 'vi' ? 'Lăng tẩm' : 'Tombs'}</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {lang === 'vi' ? 'Quần thể Di tích Cố đô' : 'Imperial Monument Complex'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-headline-md text-light-primary tabular-nums">2h</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {lang === 'vi' ? 'Phản hồi tư vấn bản địa' : 'Local concierge response'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-headline-md text-light-primary tabular-nums">3 {lang === 'vi' ? 'Ngôn ngữ' : 'Languages'}</span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {lang === 'vi' ? 'Hướng dẫn viên Việt · Anh · Pháp' : 'Guides in VI · EN · FR'}
            </span>
          </div>
        </div>
      </section>

      {/* Featured Heritage Sites */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                {lang === 'vi' ? 'DI SẢN TIÊU BIỂU' : 'SIGNATURE HERITAGE'}
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {lang === 'vi' ? 'Những Điểm đến Không thể Bỏ lỡ' : 'Landmarks of the Imperial Capital'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('heritage')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{lang === 'vi' ? 'Xem toàn bộ di sản' : 'View all heritage sites'}</span>
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {featuredSites.map((site) => {
              const isAdded = selectedIds.has(site.id);
              return (
                <article
                  key={site.id}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden border-b border-light-outline-variant">
                    <ResilientImage
                      src={site.image}
                      alt={tText(site.name, lang)}
                      fallbackLabel={tText(site.name, lang)}
                      fallbackIcon={site.icon}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-2 font-label text-label-sm text-light-secondary">
                      <span>{tText(site.era, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{site.durationHours}h</span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {tText(site.name, lang)}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant flex-1 text-pretty">
                      {tText(site.summary, lang)}
                    </p>
                    <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-label text-label-md text-light-on-surface tabular-nums">
                        {formatVnd(site.priceVnd, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToItinerary(site.id, 'heritage')}
                        className={`rounded px-3 py-1.5 font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        {isAdded
                          ? lang === 'vi'
                            ? 'Đã thêm'
                            : 'Added'
                          : lang === 'vi'
                          ? 'Thêm vào lịch trình'
                          : 'Add to itinerary'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Experience Spotlight */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="rounded-lg bg-imperial-green text-light-on-primary-container overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-gutter-xl flex flex-col justify-center gap-gutter-md">
            <span className="font-label text-label-md text-royal-gold uppercase tracking-widest">
              {tText(featuredExp.tag, lang)}
            </span>
            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-primary text-balance">
              {tText(featuredExp.title, lang)}
            </h2>
            <p className="font-body text-body-md text-light-on-primary-container text-pretty">
              {tText(featuredExp.summary, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('experiences')}
                className="rounded bg-royal-gold text-light-primary px-5 py-2.5 font-label text-label-lg hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'vi' ? 'Khám phá trải nghiệm' : 'Explore experiences'}
              </button>
              <span className="font-label text-label-md text-royal-gold tabular-nums">
                {formatVnd(featuredExp.priceVnd, lang)} / {lang === 'vi' ? 'thuyền riêng' : 'private boat'}
              </span>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[260px]">
            <ResilientImage
              src={featuredExp.image}
              alt={tText(featuredExp.title, lang)}
              fallbackLabel={tText(featuredExp.title, lang)}
              fallbackIcon={featuredExp.icon}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
