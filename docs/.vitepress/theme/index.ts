import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import StatsBar from './components/StatsBar.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('StatsBar', StatsBar)
  }
} satisfies Theme
