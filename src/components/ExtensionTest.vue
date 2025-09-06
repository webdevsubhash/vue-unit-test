<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

// Test Vue 3 Composition API
const count = ref(0)
const message = ref('Vue Extensions Working!')

const increment = () => {
  count.value++
}
</script>

<template>
  <div class="extension-test">
    <h2>{{ message }}</h2>
    <p>Count: {{ count }}</p>
    
    <!-- Test PrimeVue Button -->
    <Button 
      label="Increment" 
      severity="primary" 
      @click="increment" 
    />
    
    <!-- Test Tailwind classes (if you have Tailwind installed) -->
    <div class="mt-4 p-4 bg-blue-100 rounded-lg">
      <p class="text-blue-800">This should have blue styling if Tailwind is working</p>
    </div>
  </div>
</template>

<style scoped>
.extension-test {
  padding: 20px;
  border: 2px solid var(--p-primary-color);
  border-radius: 8px;
  margin: 20px 0;
}
</style>
