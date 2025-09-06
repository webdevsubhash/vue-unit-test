<script setup lang="ts">
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Card from 'primevue/card'
import HelloWorld from './components/HelloWorld.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'
import ExtensionTest from './components/ExtensionTest.vue'
</script>

<template>
  <div style="padding: 20px;">
    <!-- Theme Switcher -->
    <ThemeSwitcher />
    
    <!-- Extension Test Component -->
    <ExtensionTest />
    
    <h1>PrimeVue Theme Demo</h1>
    <p>Switch themes using the dropdown above to see the same components with different styling!</p>
    
    <!-- Same Button component, different appearance based on theme -->
    <div style="margin: 20px 0;">
      <h3>Buttons</h3>
      <Button label="Primary Button" severity="primary" />
      <Button label="Secondary Button" severity="secondary" style="margin-left: 10px;" />
      <Button label="Success Button" severity="success" style="margin-left: 10px;" />
      <Button label="Warning Button" severity="warning" style="margin-left: 10px;" />
      <Button label="Danger Button" severity="danger" style="margin-left: 10px;" />
    </div>
    
    <!-- Same InputText component -->
    <div style="margin: 20px 0;">
      <h3>Input Fields</h3>
      <InputText placeholder="Same input, different styling" style="width: 300px; margin-right: 10px;" />
      <InputText placeholder="Another input field" style="width: 300px;" />
    </div>
    
    <!-- Same Card component -->
    <div style="margin: 20px 0;">
      <h3>Cards</h3>
      <div style="display: flex; gap: 20px; flex-wrap: wrap;">
        <Card style="width: 300px;">
          <template #title>Same Card Component</template>
          <template #content>
            <p>This card looks different in each theme, but the functionality is identical!</p>
          </template>
        </Card>
        
        <Card style="width: 300px;">
          <template #title>Another Card</template>
          <template #content>
            <p>Notice how the colors, borders, and spacing change with each theme.</p>
          </template>
        </Card>
      </div>
    </div>
    
    <HelloWorld msg="Vite + Vue + PrimeVue" />
  </div>
</template>

<style scoped>
h1 {
  color: var(--p-primary-color);
  margin-bottom: 10px;
}

h3 {
  color: var(--p-text-color);
  margin-bottom: 10px;
}

p {
  color: var(--p-text-muted-color);
  margin-bottom: 20px;
}
</style>
