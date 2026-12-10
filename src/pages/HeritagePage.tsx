import { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { HERITAGE_SITES, formatVnd, tText } from '../data/hueData';
import type { HeritageCategory, HeritageSite, Lang, ScreenId } from '../types/hue';

interface HeritagePageProps {
  lang: Lang;
  selectedIds: Set<string>;
  onToggleItinerary: (id: string, kind: 'heritage' | 'experience') => void;
  onNavigate: (screen: ScreenId) => void;
}

export function HeritagePage({
  lang,
  selectedIds,
  onToggleItinerary,
  onNavigate,
}: HeritagePageProps) {
  const [category, setCategory] = useState<HeritageCategory>('all');
  const [query, setQuery] = useState('');
  const [activeDetail, setActiveDetail] = useState<HeritageSite | null>(null);

  const categories: { id: HeritageCategory; label: string }[] = [
    { id: 'all', label: lang === 'vi' ? 'Tất cả' : 'All' },
    { id: 'citadel', label: lang === 'vi' ? 'Hoàng thành' : 'Citadel' },
    { id: 'tomb', label: lang === 'vi' ? 'Lăng tẩm' : 'Royal Tombs' },
    { id: 'pagoda', label: lang === 'vi' ? 'Chùa chiền' : 'Pagodas' },
  ];

  const filteredSites = HERITAGE_SITES.filter((site) => {
    const matchCategory = category === 'all' || site.category === category;
    const text = `${site.name[lang]} ${site.location[lang]} ${site.summary[lang]}`.toLowerCase();
    const matchQuery = !query.trim() || text.includes(query.trim().toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <div>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section pb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            {lang === 'vi' ? 'QUẦN THỂ DI TÍCH CỐ ĐÔ' : 'HUE HERITAGE MONUMENTS'}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            {lang === 'vi' ? 'Di sản Kiến trúc Triều Nguyễn' : 'Imperial Architecture & Sacred Grounds'}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {lang === 'vi'
              ? 'Chọn các di tích muốn ghé thăm để thêm trực tiếp vào hành trình cá nhân hóa và dự toán vé tham quan.'
              : 'Select monuments to add directly to your custom Hue itinerary with opening hours and admission estimates.'}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label={lang === 'vi' ? 'Lọc theo loại di sản' : 'Filter heritage category'}
          >
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <span
              className="material-symbols-outlined text-light-secondary absolute left-3 top-1/2 -translate-y-1/2 text-body-lg"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'vi' ? 'Tìm tên di tích hoặc địa điểm...' : 'Search monument or location...'}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3 py-2 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          {filteredSites.length === 0 ? (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-light-secondary text-headline-md" aria-hidden="true">
                travel_explore
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {lang === 'vi'
                  ? 'Không tìm thấy di tích phù hợp với từ khóa hiện tại.'
                  : 'No monuments match your current search filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setQuery('');
                }}
                className="rounded border border-light-outline-variant px-4 py-1.5 font-label text-label-md text-light-primary hover:bg-light-surface-container cursor-pointer"
              >
                {lang === 'vi' ? 'Đặt lại bộ lọc' : 'Reset filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {filteredSites.map((site) => {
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
                        <span className="tabular-nums">{site.openHours}</span>
                      </div>

                      <h2 className="font-headline text-headline-sm text-light-on-surface">
                        {tText(site.name, lang)}
                      </h2>

                      <p className="font-body text-body-sm text-light-on-surface-variant flex-1 text-pretty">
                        {tText(site.summary, lang)}
                      </p>

                      <div className="flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant pt-1">
                        <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
                          location_on
                        </span>
                        <span className="truncate">{tText(site.location, lang)}</span>
                      </div>

                      <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
                        <div className="flex flex-col">
                          <span className="font-label text-label-md text-light-on-surface tabular-nums">
                            {formatVnd(site.priceVnd, lang)}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                            {site.durationHours} {lang === 'vi' ? 'giờ tham quan' : 'hrs visit'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveDetail(site)}
                            className="rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
                          >
                            {lang === 'vi' ? 'Chi tiết' : 'Details'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleItinerary(site.id, 'heritage')}
                            className={`rounded px-3 py-1.5 font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                              isAdded
                                ? 'bg-light-primary-container text-light-on-primary-container'
                                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                            }`}
                          >
                            {isAdded
                              ? lang === 'vi'
                                ? 'Đã chọn'
                                : 'Selected'
                              : lang === 'vi'
                              ? 'Chọn điểm'
                              : 'Select'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Action Bar */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="rounded-lg bg-imperial-green text-light-on-primary-container p-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-royal-gold uppercase">
              {lang === 'vi' ? 'VÉ THAM QUAN LIÊN TUYẾN' : 'HERITAGE PASS CONCIERGE'}
            </span>
            <p className="font-headline text-headline-sm text-light-on-primary">
              {lang === 'vi'
                ? 'HUE TRAVEL hỗ trợ xuất vé điện tử & xe riêng đưa đón giữa các di tích.'
                : 'We arrange combined monument passes and private transfers between sites.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('itinerary')}
            className="rounded bg-royal-gold text-light-primary px-5 py-2.5 font-label text-label-lg hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Xem lịch trình của bạn' : 'Review your itinerary'}
          </button>
        </div>
      </section>

      {/* Site Detail Modal */}
      {activeDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="heritage-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActiveDetail(null)}
        >
          <div
            className="max-w-2xl w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] max-h-64 w-full overflow-hidden border-b border-light-outline-variant">
              <ResilientImage
                src={activeDetail.image}
                alt={tText(activeDetail.name, lang)}
                fallbackLabel={tText(activeDetail.name, lang)}
                fallbackIcon={activeDetail.icon}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-secondary uppercase">
                    {tText(activeDetail.era, lang)} · {activeDetail.openHours}
                  </span>
                  <h3 id="heritage-modal-title" className="font-headline text-headline-md text-light-on-surface">
                    {tText(activeDetail.name, lang)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDetail(null)}
                  aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
                  className="rounded border border-light-outline-variant p-1.5 text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {tText(activeDetail.summary, lang)}
              </p>

              <div className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">
                  {lang === 'vi' ? 'Điểm nhấn không thể bỏ qua' : 'Architectural & Cultural Highlights'}
                </span>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                  {activeDetail.highlights[lang].map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-body-md text-light-secondary mt-0.5" aria-hidden="true">
                        check
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
                <span className="font-title text-title-md text-light-on-surface tabular-nums">
                  {formatVnd(activeDetail.priceVnd, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onToggleItinerary(activeDetail.id, 'heritage');
                    setActiveDetail(null);
                  }}
                  className="rounded bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  {selectedIds.has(activeDetail.id)
                    ? lang === 'vi'
                      ? 'Xóa khỏi lịch trình'
                      : 'Remove from itinerary'
                    : lang === 'vi'
                    ? 'Thêm vào lịch trình'
                    : 'Add to itinerary'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
