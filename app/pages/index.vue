<script setup lang="ts">
// AI modified: switching the URL language should keep the visitor's draft and visit count.
definePageMeta({ key: 'greeting-home' })
</script>

<template>
  <section class="flex w-full max-w-sm flex-col items-center text-center">
    <!-- AI modified: refresh the localized share card without remounting the form or counter. -->
    <GreetingIntro :key="$route.path" />
    <InputEntry />
    <PageView />
  </section>
</template>
