import { ResilientImage } from '../components/ResilientImage';
import { EXPERIENCES, formatVnd, tText } from '../data/hueData';
import type { Lang, ScreenId } from '../types/hue';

interface ExperiencesPageProps {
  lang: Lang;
  selectedIds: Set<string>;
  onToggleItinerary: (id: string, kind: 'heritage' | 'experience') => void;
  onNavigate: (screen: ScreenId) => void;
  onConsultExperience: (title: string) => void;
}

export function ExperiencesPage({
  lang,
  selectedIds,
  onToggleItinerary,
  onNavigate,
  onConsultExperience,
}: ExperiencesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section pb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            {lang === 'vi' ? 'TRẢI NGHIỆM BẢN ĐỊA TUYỂN CHỌN' : 'CURATED CULTURAL EXPERIENCES'}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            {lang === 'vi'
              ? 'Sống chậm Giữa Văn hóa Cung đình & Sông Hương'
              : 'Immersion in Royal Gastronomy, Music & Garden Houses'}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {lang === 'vi'
              ? 'Mỗi trải nghiệm được tổ chức riêng tư cùng nghệ nhân, đầu bếp cung đình và thuyền trưởng bản địa tại Huế.'
              : 'Every experience is hosted privately alongside Hue artisans, court chefs, and riverside custodians.'}
          </p>
        </div>
      </section>

      {/* Experience Stack */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          {EXPERIENCES.map((exp, index) => {
            const isAdded = selectedIds.has(exp.id);
            const reverseLayout = index % 2 === 1;

            return (
              <article
                key={exp.id}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div className={`lg:col-span-5 min-h-[260px] ${reverseLayout ? 'lg:order-2' : ''}`}>
                  <ResilientImage
                    src={exp.image}
                    alt={tText(exp.title, lang)}
                    fallbackLabel={tText(exp.title, lang)}
                    fallbackIcon={exp.icon}
                    className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                  />
                </div>

                <div className={`lg:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-md ${reverseLayout ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center gap-2 font-label text-label-md text-light-secondary">
                      <span>{tText(exp.tag, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{tText(exp.schedule, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {lang === 'vi' ? `Tối đa ${exp.maxGuests} khách` : `Up to ${exp.maxGuests} guests`}
                      </span>
                    </div>

                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      {tText(exp.title, lang)}
                    </h2>

                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {tText(exp.summary, lang)}
                    </p>

                    <div className="pt-gutter-xs flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">
                        {lang === 'vi' ? 'Bao gồm trong dịch vụ' : 'Included in this private session'}
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                        {exp.includes[lang].map((inc) => (
                          <li key={inc} className="flex items-start gap-1.5">
                            <span className="material-symbols-outlined text-body-md text-light-secondary mt-0.5" aria-hidden="true">
                              check_circle
                            </span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div className="flex flex-col">
                      <span className="font-title text-title-lg text-light-primary tabular-nums">
                        {formatVnd(exp.priceVnd, lang)}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {exp.durationHours} {lang === 'vi' ? 'giờ · Gói riêng' : 'hrs · Private charter'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onConsultExperience(tText(exp.title, lang))}
                        className="rounded border border-light-outline-variant bg-light-surface px-4 py-2 font-label text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
                      >
                        {lang === 'vi' ? 'Hỏi lịch trống' : 'Check availability'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleItinerary(exp.id, 'experience')}
                        className={`rounded px-4 py-2 font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-light-primary-container text-light-on-primary-container'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
                      >
                        {isAdded
                          ? lang === 'vi'
                            ? 'Đã thêm vào lịch trình'
                            : 'Added to itinerary'
                          : lang === 'vi'
                          ? 'Thêm vào lịch trình'
                          : 'Add to itinerary'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Next Step Callout */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              {lang === 'vi'
                ? 'Kết hợp cùng tham quan Di sản thành hành trình hoàn chỉnh?'
                : 'Pair these experiences with Imperial Heritage visits?'}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {lang === 'vi'
                ? 'Mở trình lập lịch trình để sắp xếp theo từng ngày và nhận báo giá tức thì.'
                : 'Open the itinerary planner to arrange your days and view instant estimates.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('itinerary')}
            className="rounded bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-label-lg hover:bg-light-primary-container cursor-pointer whitespace-nowrap shrink-0"
          >
            {lang === 'vi' ? 'Mở lịch trình' : 'Open itinerary'}
          </button>
        </div>
      </section>
    </div>
  );
}
