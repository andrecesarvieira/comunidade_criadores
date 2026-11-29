import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import StatsBar from './components/StatsBar.vue'
import CalculadoraCanal from './components/CalculadoraCanal.vue'
import SimuladorHardware from './components/SimuladorHardware.vue'
import IndiceCompleto from './components/IndiceCompleto.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('StatsBar', StatsBar)
    app.component('CalculadoraCanal', CalculadoraCanal)
    app.component('SimuladorHardware', SimuladorHardware)
    app.component('IndiceCompleto', IndiceCompleto)
  }
} satisfies Theme
