export default defineNuxtPlugin({
  // AI modified: restore the original encoded name before Nuxt Router reads Nitro's decoded path.
  order: -30,
  setup({ ssrContext, payload }) {
    if (!ssrContext || !isGreetingPath(ssrContext.url))
      return

    const { pathname, search } = useRequestURL()
    const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
    if (!pathname.startsWith(base) || !isGreetingPath(pathname.slice(base.length)))
      return

    const greetingPath = pathname.slice(base.length) + search
    ssrContext.url = greetingPath
    payload.path = greetingPath
  },
})
