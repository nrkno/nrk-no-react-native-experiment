import nb from '@/assets/locales/nb.json';
import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    nb: {
        translation: nb,
    },
};

/* eslint-disable import/no-named-as-default-member */
i18n.use(initReactI18next).init({
    compatibilityJSON: 'v4',
    resources,
    lng: Localization.getLocales()[0]?.languageCode || 'nb',
    fallbackLng: 'nb',
    interpolation: {
        escapeValue: false,
    },
});

export default i18n;
