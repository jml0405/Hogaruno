import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../locales/en/translation.json';
import es from '../locales/es/translation.json';

// Detect device language
const deviceLanguage = getLocales()[0]?.languageCode ?? 'es';

i18n
    .use(initReactI18next)
    .init({
        // @ts-ignore
        compatibilityJSON: 'v3',
        resources: {
            es: { translation: es },
            en: { translation: en },
        },
        lng: deviceLanguage, // default language
        fallbackLng: 'es',
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false, // simpler for react-native
        }
    });

export default i18n;
