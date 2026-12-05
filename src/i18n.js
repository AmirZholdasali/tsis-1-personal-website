import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en.json';
import ru from './locales/ru.json';
import kk from './locales/kk.json';

export const LANGUAGES = [
  { code: 'kk', label: 'ҚАЗ', name: 'Қазақша' },
  { code: 'ru', label: 'РУС', name: 'Русский' },
  { code: 'en', label: 'ENG', name: 'English' },
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, ru: { translation: ru }, kk: { translation: kk } },
    supportedLngs: LANGUAGES.map((l) => l.code),
    nonExplicitSupportedLngs: true, // "ru-RU" -> "ru"
    fallbackLng: 'en',
    initAsync: false, // resources are bundled, so init synchronously
    interpolation: { escapeValue: false }, // React already escapes output
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng',
    },
  });

// Keep <html lang>, <title> and meta description in sync with the active language (FR-09).
function syncDocument(lng) {
  const lang = lng?.split('-')[0] || 'en';
  document.documentElement.lang = lang;
  document.title = i18n.t('meta.title');
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'));
}
syncDocument(i18n.resolvedLanguage);
i18n.on('languageChanged', syncDocument);

export default i18n;
