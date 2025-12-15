import { defineConfig } from 'vitepress'
import container from 'markdown-it-container'

export default defineConfig({
  lang: 'es-MX',
  title: "Omnicanal PBX Hosting",
  description: "Documentación técnica y de usuario para la plataforma",
  base: '/docs/',
  themeConfig: {
    logo: './logo.png',
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía de Usuario', link: '/guia-usuario/introduccion' },
      // { text: 'GitHub', link: 'https://github.com/AldairCruz501/dids-admin-pbx' }
    ],
    sidebar: {
      '/guia-usuario/': [
        {
          text: 'Introducción',
          collapsed: false,
          items: [
            { text: 'Bienvenida', link: '/guia-usuario/introduccion' },
          ]
        },
        { 
          text: 'Usabilidad General',
          collapsed: false,
          items: [
            { text: 'Inicio de sesión', link: '/guia-usuario/login' },
            { text: 'Cambio de Modo de Color', link: '/guia-usuario/color-mode' },
            { text: 'Navegación desde la barra lateral', link: '/guia-usuario/sidebar-nav' },
            { text: 'Utilizar la plataforma como aplicación de escritorio', link: '/guia-usuario/pwa-mode' },
          ] 
        },
        {
          text: 'Administrar DIDs',
          collapsed: false,
          items: [
            { text: 'Buscar DIDs', link: '/guia-usuario/search-dids'}
          ]
        },
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/AldairCruz501/dids-admin-pbx' }
    ],
    docFooter: {
      prev: 'Página anterior',
      next: 'Página siguiente'
    },
    outline: {
      label: 'En esta página'
    }
  },

  // 👇 Aquí se activan los containers
  markdown: {
    config: (md) => {
      // ::: cards 2
      md.use(container, 'cards', {
        render: (tokens: any[], idx: number) => {
          const token = tokens[idx]

          if (token.nesting === 1) {
            const cols = token.info.trim().split(' ')[1] || '1'
            return `<div class="grid grid-cols-${cols} gap-4 my-4">`
          } else {
            return '</div>'
          }
        }
      })

      // ::: card
      md.use(container, 'card', {
        render: (tokens: any[], idx: number) => {
          const token = tokens[idx]

          if (token.nesting === 1) {
            return `<div class="p-4 rounded-lg border bg-card shadow-sm">`
          } else {
            return '</div>'
          }
        }
      })
    }
  }
})
