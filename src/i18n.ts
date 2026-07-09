import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en/common.json";
import es from "../locales/es/common.json";
import fr from "../locales/fr/common.json";

// English is the source language; other locales ship from the Sonenta CDN.
void i18n.use(initReactI18next).init({
  lng: "en",
  fallbackLng: "en",
  resources: { en: { common: en }, fr: { common: fr }, es: { common: es } },
  interpolation: { escapeValue: false },
});

export default i18n;
