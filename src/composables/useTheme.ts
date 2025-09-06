import { ref, computed } from 'vue'
import Aura from '@primevue/themes/aura'
import Lara from '@primevue/themes/lara'
import Material from '@primevue/themes/material'
import Nora from '@primevue/themes/nora'

// Available themes
const themes = {
  aura: { name: 'Aura (Modern)', preset: Aura },
  lara: { name: 'Lara (Bootstrap)', preset: Lara },
  material: { name: 'Material (Google)', preset: Material },
  nora: { name: 'Nora (Enterprise)', preset: Nora }
}

// Reactive theme state
const currentTheme = ref('aura')

// Computed theme options for dropdown
export const themeOptions = computed(() => 
  Object.entries(themes).map(([key, theme]) => ({
    label: theme.name,
    value: key
  }))
)

// Get current theme
export const getCurrentTheme = () => currentTheme.value

// Get current theme preset
export const getCurrentThemePreset = () => themes[currentTheme.value as keyof typeof themes].preset

// Set theme
export const setTheme = (themeKey: string) => {
  if (themes[themeKey as keyof typeof themes]) {
    currentTheme.value = themeKey
    localStorage.setItem('selectedTheme', themeKey)
    return themes[themeKey as keyof typeof themes].preset
  }
  return null
}

// Load theme from localStorage
export const loadSavedTheme = () => {
  const savedTheme = localStorage.getItem('selectedTheme')
  if (savedTheme && themes[savedTheme as keyof typeof themes]) {
    currentTheme.value = savedTheme
    return themes[savedTheme as keyof typeof themes].preset
  }
  return themes.aura.preset
}
