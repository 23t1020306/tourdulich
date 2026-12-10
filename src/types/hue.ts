export type Lang = 'vi' | 'en';

export type ScreenId = 'home' | 'heritage' | 'experiences' | 'itinerary' | 'contact';

export type HeritageCategory = 'all' | 'citadel' | 'tomb' | 'pagoda';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface HeritageSite {
  id: string;
  category: Exclude<HeritageCategory, 'all'>;
  name: LocalizedText;
  era: LocalizedText;
  location: LocalizedText;
  openHours: string;
  durationHours: number;
  priceVnd: number;
  summary: LocalizedText;
  highlights: {
    vi: string[];
    en: string[];
  };
  image: string;
  icon: string;
}

export interface ExperienceItem {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  schedule: LocalizedText;
  durationHours: number;
  priceVnd: number;
  maxGuests: number;
  summary: LocalizedText;
  includes: {
    vi: string[];
    en: string[];
  };
  image: string;
  icon: string;
}

export interface ItinerarySelectionItem {
  id: string;
  kind: 'heritage' | 'experience';
  title: LocalizedText;
  durationHours: number;
  priceVnd: number;
  day: 1 | 2 | 3;
}

export interface PresetItinerary {
  id: '1-day' | '2-day' | '3-day';
  title: LocalizedText;
  subtitle: LocalizedText;
  days: number;
  items: { id: string; kind: 'heritage' | 'experience'; day: 1 | 2 | 3 }[];
}

export interface ContactPrefill {
  topicKey?: string;
  message?: string;
  date?: string;
}
