import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import HeroMark from './HeroMark.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  // L'illustration animée prend la place de l'image du héros de la page d'accueil.
  Layout: () => h(DefaultTheme.Layout, null, { 'home-hero-image': () => h(HeroMark) }),
}
