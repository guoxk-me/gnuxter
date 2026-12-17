import { vAutoAnimate } from '@formkit/auto-animate/vue'

// AI modified: the upstream Nuxt plugin erases the other plugins' inferred injection types.
export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.directive('auto-animate', vAutoAnimate)
})
