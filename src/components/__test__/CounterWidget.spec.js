import { mount } from '@vue/test-utils'
import { describe, it, expect } from "vitest";
import CounterWidget from "../CounterWidget.vue";
import { createPinia } from 'pinia';
import { useButterfliesStore } from '@/stores/butterflies.js';
import { setActivePinia } from 'pinia';

describe("Counter widget test", () => {
  it('Counter response to plus and minus', async () => {
    const pinia = createPinia()
    setActivePinia(pinia)

    const store = useButterfliesStore()
    store.resetDatabase()

    const wrapper = mount(CounterWidget, {
      global : {
        plugins : [pinia]
      },
      props : {
        id : 1
      }
    })

    expect(wrapper.text()).toContain(0)

    await wrapper.find('[class="btn btn-success"]').trigger('click')

    expect(wrapper.text()).toContain(1)

    await wrapper.find("#minus").trigger('click')

    expect(wrapper.text()).toContain(0)

  })
})
