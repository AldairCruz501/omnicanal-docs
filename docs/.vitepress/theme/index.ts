import DefaultTheme from 'vitepress/theme'
import { LayoutDashboard, TrendingUp, Bolt, Users, Briefcase, Code2, Github, Globe } from 'lucide-vue-next'
import type { App } from 'vue'

export default {
  ...DefaultTheme,
  enhanceApp({ app }: { app: App }) {
    app.component('LayoutDashboard', LayoutDashboard)
    app.component('TrendingUp', TrendingUp)
    app.component('Bolt', Bolt)
    app.component('Users', Users)
    app.component('Briefcase', Briefcase)
    app.component('Code2', Code2)
    app.component('Globe', Globe)
  }
}

