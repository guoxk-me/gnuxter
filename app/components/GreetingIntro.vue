<script setup lang="ts">
const { $starterInfo } = useNuxtApp()
const { t } = useI18n()
const description = t('app.description')

useSeoMeta({ title: $starterInfo.name, description })
defineOgImage('SiteCard', {
  title: $starterInfo.name,
  description,
  eyebrow: 'Nuxt 4 Starter',
  domain: $starterInfo.domain,
})
</script>

<template>
  <!-- AI modified: keep Lite's heading and icon in the same flex column as the form. -->
  <NuxtImg src="/icon.png" alt="" width="40" height="40" format="webp" preload class="size-10 rounded-lg border border-border/80" />
  <h1 class="mt-5 font-mono text-xl font-medium tracking-tight text-balance sm:text-2xl">
    {{ $starterInfo.name }}
  </h1>
  <p class="mt-2 max-w-xs text-sm leading-relaxed text-pretty text-muted-foreground">
    {{ description }}
  </p>
</template>
