<script setup lang="ts">
import { onMounted } from 'vue'
import Select from 'primevue/select'
import { themeOptions, getCurrentTheme, setTheme, loadSavedTheme } from '../composables/useTheme'

// Load saved theme on mount
onMounted(() => {
  loadSavedTheme()
})

// Function to switch theme
const switchTheme = (theme: any) => {
  const preset = setTheme(theme.value)
  if (preset) {
    // Show a message about theme switching
    console.log(`Theme switched to: ${theme.label}`)
    alert(`Theme switched to: ${theme.label}\n\nNote: To see the theme change, you need to update the theme in src/config/primevue.ts and restart the dev server.`)
  }
}
</script>

<template>
  <div class="theme-switcher">
    <label for="theme-select" style="margin-right: 10px; font-weight: bold;">
      Choose Theme:
    </label>
    <Select
      id="theme-select"
      :model-value="getCurrentTheme()"
      :options="themeOptions"
      option-label="label"
      option-value="value"
      @change="switchTheme"
      style="width: 200px;"
      placeholder="Select a theme"
    />
  </div>
</template>

<style scoped>
.theme-switcher {
  display: flex;
  align-items: center;
  margin: 20px 0;
  padding: 15px;
  background: var(--p-surface-50);
  border-radius: 8px;
  border: 1px solid var(--p-surface-200);
}
</style>
