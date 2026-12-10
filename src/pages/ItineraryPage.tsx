import { useState, type FormEvent } from 'react';
import {
  EXPERIENCES,
  HERITAGE_SITES,
  PRESET_ITINERARIES,
  formatVnd,
  tText,
} from '../data/hueData';
import type { ItinerarySelectionItem, Lang, PresetItinerary } from '../types/hue';

interface ItineraryPageProps {
  lang: Lang;
  items: ItinerarySelectionItem[];
  onApplyPreset: (preset: PresetItinerary) => void;
  onRemoveItem: (id: string) => void;
  onChangeDay: (id: string, day: 1 | 2 | 3) => void;
  onResetEmpty: () => void;
  onSendToConcierge: (summaryText: string, date: string) => void;
}

export function ItineraryPage({
  lang,
  items,
  onApplyPreset,
  onRemoveItem,
  onChangeDay,
  onResetEmpty,
  onSendToConcierge,
}: ItineraryPageProps) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [guests, setGuests] = useState(2);
  const [startDate, setStartDate] = useState(todayStr);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const totalHours = items.reduce((acc, item) => acc + item.durationHours, 0);
  const totalVnd = items.reduce((acc, item) => {
    // Heritage entrance tickets scale per guest; private experiences are per charter/group
    if (item.kind === 'heritage') {
      return acc + item.priceVnd * guests;
    }
    return acc + item.priceVnd;
  }, 0);

  const groupedByDay: Record<1 | 2 | 3, ItinerarySelectionItem[]> = {
    1: items.filter((i) => i.day === 1),
    2: items.filter((i) => i.day === 2),
    3: items.filter((i) => i.day === 3),
  };

  const buildSummaryText = () => {
    const lines = items.map(
      (i) => `- Day ${i.day}: ${tText(i.title, lang)} (${i.durationHours}h)`
    );
    return lang === 'vi'
      ? `Lịch trình dự kiến (${guests} khách, khởi hành ${startDate}):\n${lines.join('\n')}\nTổng dự kiến: ${formatVnd(totalVnd, lang)}`
      : `Planned Itinerary (${guests} guests, arrival ${startDate}):\n${lines.join('\n')}\nEstimated total: ${formatVnd(totalVnd, lang)}`;
  };

  const handleQuickBook = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;
    setBookingConfirmed(true);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section pb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            {lang === 'vi' ? 'THIẾT KẾ HÀNH TRÌNH RIÊNG' : 'BESPOKE HUE ITINERARY'}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            {lang === 'vi' ? 'Lịch trình & Đặt dịch vụ tại Huế' : 'Itinerary Planner & Reservations'}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {lang === 'vi'
              ? 'Chọn nhanh lộ trình mẫu 1–3 ngày hoặc tinh chỉnh từng điểm đến và trải nghiệm theo nhịp độ riêng của bạn.'
              : 'Start from a curated 1 to 3-day blueprint or customize your stops, pace, and guest count.'}
          </p>
        </div>

        {/* Preset Templates */}
        <div className="mt-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          {PRESET_ITINERARIES.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                onApplyPreset(preset);
                setBookingConfirmed(false);
              }}
              className="text-left rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-1.5 hover:border-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <span className="font-label text-label-sm text-light-secondary uppercase tabular-nums">
                {preset.days} {lang === 'vi' ? 'NGÀY' : preset.days === 1 ? 'DAY' : 'DAYS'} ·{' '}
                {preset.items.length} {lang === 'vi' ? 'HOẠT ĐỘNG' : 'STOPS'}
              </span>
              <span className="font-headline text-headline-sm text-light-on-surface">
                {tText(preset.title, lang)}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {tText(preset.subtitle, lang)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Planner Split */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left 7 Cols: Day-by-Day Schedule */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {lang === 'vi' ? 'Chi tiết theo từng ngày' : 'Day-by-Day Schedule'}
              </h2>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={onResetEmpty}
                  className="font-label text-label-md text-light-secondary hover:text-light-primary cursor-pointer"
                >
                  {lang === 'vi' ? 'Xóa toàn bộ' : 'Clear all'}
                </button>
              )}
            </div>

            {items.length === 0 ? (
              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {lang === 'vi' ? 'Chưa có điểm dừng nào trong lịch trình' : 'Your itinerary is currently empty'}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {lang === 'vi'
                    ? 'Hãy chọn một lịch trình mẫu phía trên hoặc thêm điểm tham quan từ mục Di sản và Trải nghiệm.'
                    : 'Choose one of the curated templates above, or add monuments and private experiences from the catalog.'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                {([1, 2, 3] as const).map((dayNum) => {
                  const dayItems = groupedByDay[dayNum];
                  if (dayItems.length === 0) return null;
                  return (
                    <div
                      key={dayNum}
                      className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md"
                    >
                      <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                        <h3 className="font-headline text-headline-sm text-light-primary">
                          {lang === 'vi' ? `Ngày ${dayNum}` : `Day ${dayNum}`}
                        </h3>
                        <span className="font-label text-label-sm text-light-secondary tabular-nums">
                          {dayItems.reduce((sum, x) => sum + x.durationHours, 0)}{' '}
                          {lang === 'vi' ? 'giờ hoạt động' : 'hrs planned'}
                        </span>
                      </div>

                      <div className="flex flex-col gap-gutter-sm">
                        {dayItems.map((item) => {
                          const detail =
                            item.kind === 'heritage'
                              ? HERITAGE_SITES.find((s) => s.id === item.id)
                              : EXPERIENCES.find((e) => e.id === item.id);

                          return (
                            <div
                              key={item.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm rounded border border-light-outline-variant bg-light-surface p-gutter-md"
                            >
                              <div className="flex flex-col gap-0.5">
                                <span className="font-label text-label-sm text-light-secondary">
                                  {item.kind === 'heritage'
                                    ? lang === 'vi'
                                      ? 'Di tích'
                                      : 'Heritage'
                                    : lang === 'vi'
                                    ? 'Trải nghiệm'
                                    : 'Experience'}
                                  {' · '}
                                  <span className="tabular-nums">{item.durationHours}h</span>
                                  {detail ? ` · ${formatVnd(detail.priceVnd, lang)}` : ''}
                                </span>
                                <span className="font-title text-title-md text-light-on-surface">
                                  {tText(item.title, lang)}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <label className="sr-only" htmlFor={`day-select-${item.id}`}>
                                  {lang === 'vi' ? 'Chọn ngày' : 'Assign day'}
                                </label>
                                <select
                                  id={`day-select-${item.id}`}
                                  value={item.day}
                                  onChange={(e) =>
                                    onChangeDay(item.id, Number(e.target.value) as 1 | 2 | 3)
                                  }
                                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none"
                                >
                                  <option value={1}>{lang === 'vi' ? 'Ngày 1' : 'Day 1'}</option>
                                  <option value={2}>{lang === 'vi' ? 'Ngày 2' : 'Day 2'}</option>
                                  <option value={3}>{lang === 'vi' ? 'Ngày 3' : 'Day 3'}</option>
                                </select>
                                <button
                                  type="button"
                                  onClick={() => onRemoveItem(item.id)}
                                  aria-label={lang === 'vi' ? 'Xóa khỏi lịch trình' : 'Remove item'}
                                  className="rounded border border-light-outline-variant p-1.5 text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                                    delete
                                  </span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 5 Cols: Summary & Direct Booking */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-lg bg-imperial-green text-light-on-primary-container p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-royal-gold uppercase">
                {lang === 'vi' ? 'TỔNG QUAN CHI PHÍ DỰ KIẾN' : 'ITINERARY ESTIMATE'}
              </span>
              <div className="flex items-baseline justify-between border-b border-light-outline pb-gutter-sm">
                <span className="font-body text-body-md">
                  {lang === 'vi' ? 'Tổng thời lượng' : 'Total duration'}
                </span>
                <span className="font-title text-title-md text-light-on-primary tabular-nums">
                  {totalHours} {lang === 'vi' ? 'giờ' : 'hours'}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-body text-body-md">
                  {lang === 'vi' ? 'Dự toán vé & gói riêng' : 'Tickets & private packages'}
                </span>
                <span className="font-display text-headline-md text-royal-gold tabular-nums">
                  {formatVnd(totalVnd, lang)}
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-primary-container/90">
                {lang === 'vi'
                  ? 'Giá vé di tích tính theo số khách; du thuyền và ẩm thực phủ đệ tính theo gói riêng.'
                  : 'Monument tickets scale per guest; river boats and private dinners are quoted per group.'}
              </p>
            </div>

            <form
              onSubmit={handleQuickBook}
              className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md"
            >
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {lang === 'vi' ? 'Đặt giữ chỗ Lịch trình' : 'Reserve This Itinerary'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {lang === 'vi' ? 'Ngày khởi hành' : 'Start date'}
                  </span>
                  <input
                    type="date"
                    min={todayStr}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md tabular-nums focus:border-light-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {lang === 'vi' ? 'Số lượng khách' : 'Guests'}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                    className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md tabular-nums focus:border-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  {lang === 'vi' ? 'Họ và tên' : 'Full name'}
                </span>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={lang === 'vi' ? 'Nguyễn Minh Anh' : 'Nguyen Minh Anh'}
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="minhanh@example.vn"
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-body-md focus:border-light-primary focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                <button
                  type="submit"
                  disabled={items.length === 0}
                  className="w-full rounded bg-light-primary text-light-on-primary px-4 py-2.5 font-label text-label-lg hover:bg-light-primary-container disabled:opacity-50 cursor-pointer"
                >
                  {lang === 'vi' ? 'Xác nhận yêu cầu đặt lịch' : 'Confirm reservation request'}
                </button>
                <button
                  type="button"
                  disabled={items.length === 0}
                  onClick={() => onSendToConcierge(buildSummaryText(), startDate)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface text-light-on-surface px-4 py-2 font-label text-label-md hover:bg-light-surface-container disabled:opacity-50 cursor-pointer"
                >
                  {lang === 'vi'
                    ? 'Chuyển sang trang Liên hệ để tùy chỉnh thêm'
                    : 'Customize further with Concierge'}
                </button>
              </div>

              {bookingConfirmed && (
                <div
                  role="status"
                  className="rounded border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-1"
                >
                  <div className="flex items-center gap-1.5 text-light-primary">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-title text-title-md">
                      {lang === 'vi' ? 'Đã ghi nhận yêu cầu giữ chỗ' : 'Reservation request received'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {lang === 'vi'
                      ? `HUE TRAVEL đã nhận lịch trình ${items.length} điểm cho ${guests} khách vào ngày ${startDate} và sẽ gửi xác nhận qua ${guestEmail}.`
                      : `We have received your ${items.length}-stop itinerary for ${guests} guests on ${startDate} and will confirm at ${guestEmail}.`}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
