import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'
import HomeInicio from './components/HomeInicio.vue'
import StatsBar from './components/StatsBar.vue'
import CalculadoraCanal from './components/CalculadoraCanal.vue'
import SimuladorHardware from './components/SimuladorHardware.vue'
import SimuladorCustoLLM from './components/SimuladorCustoLLM.vue'
import IndiceCompleto from './components/IndiceCompleto.vue'
import FluxoEtapas from './components/FluxoEtapas.vue'
import DiagramaAmpliavel from './components/DiagramaAmpliavel.vue'
import RecomendacaoVideo from './components/RecomendacaoVideo.vue'
import NovidadesRecentes from './components/NovidadesRecentes.vue'
import CatalogoFerramentas from './components/CatalogoFerramentas.vue'
import ArvoreDecisao from './components/ArvoreDecisao.vue'
import CatalogoVideos from './components/CatalogoVideos.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeInicio', HomeInicio)
    app.component('StatsBar', StatsBar)
    app.component('CalculadoraCanal', CalculadoraCanal)
    app.component('SimuladorHardware', SimuladorHardware)
    app.component('SimuladorCustoLLM', SimuladorCustoLLM)
    app.component('IndiceCompleto', IndiceCompleto)
    app.component('FluxoEtapas', FluxoEtapas)
    app.component('DiagramaAmpliavel', DiagramaAmpliavel)
    app.component('RecomendacaoVideo', RecomendacaoVideo)
    app.component('NovidadesRecentes', NovidadesRecentes)
    app.component('CatalogoFerramentas', CatalogoFerramentas)
    app.component('ArvoreDecisao', ArvoreDecisao)
    app.component('CatalogoVideos', CatalogoVideos)
  }
} satisfies Theme
