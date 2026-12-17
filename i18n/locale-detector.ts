// AI modified: signed previews follow the shared page's locale, including after client navigation.
export default defineI18nLocaleDetector((event, { defaultLocale }) =>
  getQuery(event).lang === 'en'
    ? 'en'
    : defaultLocale,
)
