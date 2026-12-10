import { useEffect, useState, type FormEvent } from 'react';
import { CONTACT_FAQS, CONTACT_TOPICS, PICKUP_HUBS, UI_COPY, tText } from '../data/hueData';
import type { ContactPrefill, Lang } from '../types/hue';

interface ContactPageProps {
  lang: Lang;
  prefill?: ContactPrefill | null;
  onClearPrefill?: () => void;
}

export function ContactPage({ lang, prefill, onClearPrefill }: ContactPageProps) {
  const copy = UI_COPY[lang];
  const todayStr = new Date().toISOString().split('T')[0];

  const [selectedTopicKey, setSelectedTopicKey] = useState<string>('itinerary');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [arrivalDate, setArrivalDate] = useState(todayStr);
  const [message, setMessage] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    name: string;
    email: string;
    topicLabel: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (prefill) {
      if (prefill.topicKey) setSelectedTopicKey(prefill.topicKey);
      if (prefill.message) setMessage(prefill.message);
      if (prefill.date) setArrivalDate(prefill.date);
      setSubmittedInfo(null);
      onClearPrefill?.();
    }
  }, [prefill, onClearPrefill]);

  const activeTopic =
    CONTACT_TOPICS.find((t) => t.key === selectedTopicKey) ?? CONTACT_TOPICS[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !trimmedMessage) {
      setFormError(
        lang === 'vi'
          ? 'Vui lòng điền đầy đủ họ tên, số điện thoại, email và nội dung yêu cầu.'
          : 'Please complete your name, phone number, email, and inquiry message.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError(
        lang === 'vi'
          ? 'Địa chỉ email chưa đúng định dạng. Vui lòng kiểm tra lại.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    setFormError(null);
    setSubmittedInfo({
      name: trimmedName,
      email: trimmedEmail,
      topicLabel: tText(activeTopic.label, lang),
    });
  };

  return (
    <div id="lien-he-chinh">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pt-section pb-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            {copy.contactEyebrow}
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            {copy.contactTitle}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {copy.contactSubtitle}
          </p>
        </div>
      </section>

      {/* Inquiry Form & Office Info */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-section">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left 7 Columns: Consultation Form */}
          <div className="lg:col-span-7 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-gutter-md">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                {copy.formHeading}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {copy.formSubheading}
              </p>
            </div>

            {/* Topic Chips */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                {copy.formTopic}
              </span>
              <div
                className="flex flex-wrap items-center gap-gutter-sm"
                role="group"
                aria-label={lang === 'vi' ? 'Chọn chủ đề tư vấn' : 'Select consultation topic'}
              >
                {CONTACT_TOPICS.map((topic) => {
                  const isSelected = topic.key === selectedTopicKey;
                  return (
                    <button
                      key={topic.key}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTopicKey(topic.key)}
                      className={`inline-flex items-center rounded-full px-4 py-1.5 font-label text-label-md transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-light-primary-container text-light-on-primary-container'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                      }`}
                    >
                      <span>{tText(topic.label, lang)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {copy.fieldName}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.fieldNamePlaceholder}
                    className="rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {copy.fieldPhone}
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={copy.fieldPhonePlaceholder}
                    className="rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {copy.fieldEmail}
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.fieldEmailPlaceholder}
                    className="rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {copy.fieldDate}
                  </span>
                  <input
                    type="date"
                    min={todayStr}
                    value={arrivalDate}
                    onChange={(e) => setArrivalDate(e.target.value)}
                    className="rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">
                  {copy.fieldMessage}
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.fieldMessagePlaceholder}
                  className="rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md px-3 py-2 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              {formError && (
                <div
                  role="alert"
                  className="rounded border border-light-error bg-light-error-container px-4 py-2.5 font-body text-body-sm text-light-on-error-container"
                >
                  {formError}
                </div>
              )}

              <div className="flex items-center justify-end pt-gutter-xs">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{copy.btnSend}</span>
                </button>
              </div>
            </form>

            {submittedInfo && (
              <div
                id="contact-success"
                role="status"
                className="flex flex-col gap-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-lg"
              >
                <div className="flex items-center gap-gutter-xs text-light-primary">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    check_circle
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {copy.successTitle}
                  </h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {lang === 'en'
                    ? `Thank you ${submittedInfo.name}. Your inquiry regarding "${submittedInfo.topicLabel}" has been sent. Our Hue concierge will reply to ${submittedInfo.email} within 2 hours.`
                    : `Cảm ơn ${submittedInfo.name}. Yêu cầu "${submittedInfo.topicLabel}" của bạn đã được chuyển tới đội ngũ tại Huế và sẽ được phản hồi qua ${submittedInfo.email} trong vòng 2 giờ.`}
                </p>
              </div>
            )}
          </div>

          {/* Right 5 Columns: Office Details & Pickup Hubs */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-light-secondary uppercase">
                {copy.officeEyebrow}
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                {copy.officeHeading}
              </h2>

              <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-light-secondary mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {copy.officeAddressLabel}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {copy.officeAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-light-secondary mt-0.5" aria-hidden="true">
                    call
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {copy.officeHotlineLabel}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {copy.officeHotline}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-light-secondary mt-0.5" aria-hidden="true">
                    mail
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {copy.officeEmailLabel}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {copy.officeEmail}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-light-secondary mt-0.5" aria-hidden="true">
                    schedule
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-light-on-surface">
                      {copy.officeHoursLabel}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {copy.officeHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pickup Hubs Card */}
            <div className="rounded-lg bg-imperial-green text-light-on-primary-container p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-royal-gold uppercase">
                {copy.hubsEyebrow}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-primary">
                {copy.hubsHeading}
              </h3>
              <div className="flex flex-col gap-gutter-sm border-t border-light-outline pt-gutter-md">
                {PICKUP_HUBS.map((hub) => (
                  <div key={hub.name.en} className="flex items-center justify-between gap-4">
                    <span className="font-body text-body-md text-light-on-primary-container">
                      {tText(hub.name, lang)}
                    </span>
                    <span className="font-label text-label-sm text-royal-gold tabular-nums shrink-0">
                      {tText(hub.time, lang)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-section">
        <div className="flex flex-col gap-gutter-lg max-w-3xl">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            {copy.faqHeading}
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {CONTACT_FAQS.map((faq) => (
              <details
                key={faq.q.en}
                open={faq.defaultOpen}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md"
              >
                <summary className="cursor-pointer font-title text-title-md text-light-on-surface">
                  {tText(faq.q, lang)}
                </summary>
                <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-sm text-pretty">
                  {tText(faq.a, lang)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
