import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useButterfliesStore } from '../butterflies'

describe('Butterflies pinia test', () => {
  let butterflies

  beforeEach(() => {
    setActivePinia(createPinia()) 
    butterflies = useButterfliesStore()
    butterflies.loadButterflies()
  })

  it('returns an array of butterflies', () => {
    expect(butterflies.butterflies).toBeInstanceOf(Array)
  })

  it('returns 0 count by default', () => {
    expect(butterflies.getButterfly(0).count).toBe(0);
  })

  it('correctly manipulates count', () => {
    expect(butterflies.getButterfly(0).count).toBe(0);
    butterflies.increaseCount(0)
    butterflies.increaseCount(0)
    expect(butterflies.getButterfly(0).count).toBe(2);
    butterflies.decreaseCount(0)
    expect(butterflies.getButterfly(0).count).toBe(1);
    butterflies.clearCount(0)
    expect(butterflies.getButterfly(0).count).toBe(0);
  })
})
