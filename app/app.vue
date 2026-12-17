<script setup lang="ts">
const { localeProperties, t } = useI18n()
const nuxtApp = useNuxtApp()
const { $starterInfo } = nuxtApp

// AI modified: early navigation must not reuse the first page's SSR share image.
onMounted(() => {
  if (!nuxtApp.isHydrating)
    return
  const removeGuard = useRouter().beforeResolve(() => new Promise<void>(resolve => onNuxtReady(resolve)))
  onNuxtReady(removeGuard)
})

// AI modified: use the mounted app's icon on every route, including nested greetings.
const basePath = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const colorMode = useColorMode()
useSeoMeta({
  ogSiteName: $starterInfo.name,
  ogLocale: () => localeProperties.value.language?.replace('-', '_'),
  twitterCard: 'summary_large_image',
})
useSchemaOrg([
  defineWebSite({
    name: $starterInfo.name,
    description: () => t('app.description'),
  }),
  defineWebPage(),
])
useHead(() => ({
  titleTemplate: title => title && title !== $starterInfo.name
    ? `${title} · ${$starterInfo.name}`
    : $starterInfo.name,
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: `${basePath}/favicon.svg` },
    { rel: 'apple-touch-icon', href: `${basePath}/apple-touch-icon-180x180.png` },
  ],
  meta: [
    {
      name: 'theme-color',
      content: colorMode.value === 'dark'
        ? '#09090b'
        : '#ffffff',
    },
  ],
  htmlAttrs: { lang: localeProperties.value.language },
}))
</script>

<template>
  <NuxtPwaManifest />
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <UiToaster />
  <AgentConfirmation />
  <PwaPrompt />
</template>
