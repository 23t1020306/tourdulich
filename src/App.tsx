import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { HeritagePage } from './pages/HeritagePage';
import { HomePage } from './pages/HomePage';
import { ItineraryPage } from './pages/ItineraryPage';
import { EXPERIENCES, HERITAGE_SITES, PRESET_ITINERARIES } from './data/hueData';
import type {
  ContactPrefill,
  ItinerarySelectionItem,
  Lang,
  PresetItinerary,
  ScreenId,
} from './types/hue';

function buildItineraryFromPreset(preset: PresetItinerary): ItinerarySelectionItem[] {
  const result: ItinerarySelectionItem[] = [];
  for (const ref of preset.items) {
    if (ref.kind === 'heritage') {
      const site = HERITAGE_SITES.find((s) => s.id === ref.id);
      if (site) {
        result.push({
          id: site.id,
          kind: 'heritage',
          title: site.name,
          durationHours: site.durationHours,
          priceVnd: site.priceVnd,
          day: ref.day,
        });
      }
    } else {
      const exp = EXPERIENCES.find((e) => e.id === ref.id);
      if (exp) {
        result.push({
          id: exp.id,
          kind: 'experience',
          title: exp.title,
          durationHours: exp.durationHours,
          priceVnd: exp.priceVnd,
          day: ref.day,
        });
      }
    }
  }
  return result;
}

export default function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [activeScreen, setActiveScreen] = useState<ScreenId>('contact');
  const [itineraryItems, setItineraryItems] = useState<ItinerarySelectionItem[]>(() =>
    buildItineraryFromPreset(PRESET_ITINERARIES[1])
  );
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const selectedIds = new Set(itineraryItems.map((i) => i.id));

  const handleToggleItineraryItem = (id: string, kind: 'heritage' | 'experience') => {
    setItineraryItems((prev) => {
      if (prev.some((item) => item.id === id)) {
        return prev.filter((item) => item.id !== id);
      }
      if (kind === 'heritage') {
        const site = HERITAGE_SITES.find((s) => s.id === id);
        if (!site) return prev;
        return [
          ...prev,
          {
            id: site.id,
            kind: 'heritage',
            title: site.name,
            durationHours: site.durationHours,
            priceVnd: site.priceVnd,
            day: 1,
          },
        ];
      }
      const exp = EXPERIENCES.find((e) => e.id === id);
      if (!exp) return prev;
      return [
        ...prev,
        {
          id: exp.id,
          kind: 'experience',
          title: exp.title,
          durationHours: exp.durationHours,
          priceVnd: exp.priceVnd,
          day: 1,
        },
      ];
    });
  };

  const handleApplyPreset = (preset: PresetItinerary) => {
    setItineraryItems(buildItineraryFromPreset(preset));
  };

  const handleRemoveItineraryItem = (id: string) => {
    setItineraryItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleChangeDay = (id: string, day: 1 | 2 | 3) => {
    setItineraryItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, day } : item))
    );
  };

  const handleSendToConcierge = (summaryText: string, date: string) => {
    setContactPrefill({
      topicKey: 'itinerary',
      message: summaryText,
      date,
    });
    setActiveScreen('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConsultExperience = (title: string) => {
    setContactPrefill({
      topicKey: 'private-tour',
      message:
        lang === 'vi'
          ? `Tôi muốn kiểm tra lịch trống và đặt gói riêng cho trải nghiệm: ${title}.`
          : `I would like to check availability for a private booking of: ${title}.`,
    });
    setActiveScreen('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        itineraryCount={itineraryItems.length}
      />

      <main className="flex-1">
        {activeScreen === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={setActiveScreen}
            onAddToItinerary={handleToggleItineraryItem}
            selectedIds={selectedIds}
          />
        )}

        {activeScreen === 'heritage' && (
          <HeritagePage
            lang={lang}
            selectedIds={selectedIds}
            onToggleItinerary={handleToggleItineraryItem}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'experiences' && (
          <ExperiencesPage
            lang={lang}
            selectedIds={selectedIds}
            onToggleItinerary={handleToggleItineraryItem}
            onNavigate={setActiveScreen}
            onConsultExperience={handleConsultExperience}
          />
        )}

        {activeScreen === 'itinerary' && (
          <ItineraryPage
            lang={lang}
            items={itineraryItems}
            onApplyPreset={handleApplyPreset}
            onRemoveItem={handleRemoveItineraryItem}
            onChangeDay={handleChangeDay}
            onResetEmpty={() => setItineraryItems([])}
            onSendToConcierge={handleSendToConcierge}
          />
        )}

        {activeScreen === 'contact' && (
          <ContactPage
            lang={lang}
            prefill={contactPrefill}
            onClearPrefill={() => setContactPrefill(null)}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={setActiveScreen} />
    </div>
  );
}
