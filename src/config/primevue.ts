import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import Lara from '@primevue/themes/lara'
import Material from '@primevue/themes/material'
import Nora from '@primevue/themes/nora'

// Available themes
const themes = {
  aura: Aura,
  lara: Lara,
  material: Material,
  nora: Nora,
}

// Current theme selection - change this to switch themes
const currentTheme = 'nora'

export const primeVueConfig = {
  theme: {
    preset: themes[currentTheme as keyof typeof themes],
    options: {
      prefix: 'p',
      darkModeSelector: 'system',
      cssLayer: {
        name: 'primevue',
        order: 'tailwind-base, primevue, tailwind-utilities'
      }
    }
  }
}

// Export theme names for easy reference
export const availableThemes = Object.keys(themes)
export const currentThemeName = currentTheme

export default PrimeVue
