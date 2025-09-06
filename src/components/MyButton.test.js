import { mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import { describe, it, expect } from 'vitest'
import MyButton from './MyButton.vue'

describe('MyButton.vue', () => {
  it('renders with PrimeVue', () => {
    const wrapper = mount(MyButton, {
      global: {
        plugins: [PrimeVue],
        components: { Button }
      }
    })
    expect(wrapper.text()).toContain('Click Me')
  })
})
