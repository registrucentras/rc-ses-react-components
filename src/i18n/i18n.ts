import { Locale } from 'date-fns'
import { enUS, lt as ltLT } from 'date-fns/locale'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import CookieStorage from '@/components/shared/storage/CookieStorage'
import env from '@/env'

import commonEn from './namespaces/common/en.json'
import commonLt from './namespaces/common/lt.json'
import inputEn from './namespaces/input/en.json'
import inputLt from './namespaces/input/lt.json'

export type SupportedLngs = 'lt' | 'en'

export const locales: Record<SupportedLngs, Locale> = { en: enUS, lt: ltLT }

const storage = new CookieStorage()

export type SupportedLanguage = 'lt' | 'en'

i18n.use(initReactI18next).init({
  fallbackLng: 'lt',
  interpolation: {
    escapeValue: false,
  },
  lng: storage.getItem(env.ENV_LANGUAGE_COOKIE_NAME) ?? env.ENV_FRONTEND_DEFAULT_LANG,
  react: {
    transKeepBasicHtmlNodesFor: ['br', 'b', 'strong', 'i', 'p', 'a'],
  },
  resources: {
    lt: {
      common: commonLt,
      input: inputLt,
    },
    en: {
      common: commonEn,
      input: inputEn,
    },
  },
  supportedLngs: ['lt', 'en'],
})

const isSupportedLanguage = (language: string): language is SupportedLanguage =>
  language === 'lt' || language === 'en'

/**
 * The library keeps its own i18next instance and takes its starting language from
 * the language cookie. A host that resolves its language elsewhere (ses-ui uses the
 * URL and writes the cookie only after render) calls this with its language after
 * its own i18n init and on every change, so library texts follow the page.
 * Unsupported languages are ignored.
 */
export function setRcSesLanguage(language: string) {
  if (!isSupportedLanguage(language) || i18n.language === language) return
  i18n.changeLanguage(language)
}

export default i18n
