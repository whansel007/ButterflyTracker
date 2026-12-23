<script setup>
import { defineProps, ref } from 'vue'
import { useButterfliesStore } from '@/stores/butterflies.js'
import CounterWidget from './CounterWidget.vue'
import ButterflyImage from './ButterflyImage.vue'

const props = defineProps({
  id: Number,
})

const butterfliesStore = useButterfliesStore()
const butterfly = ref(butterfliesStore.getButterfly(props.id))
const isPressed = ref(false)

function handleImageClick() {
  isPressed.value = true
  butterfliesStore.increaseCount(butterfly.value.id)
  // Reset press state after animation
  setTimeout(() => { isPressed.value = false }, 100)
}
</script>

<template>
  <article class="bcard" :class="{ 'bcard--pressed': isPressed }">
    <div class="bcard-body">
      <RouterLink class="bcard-name" :to="'/butterfly/' + butterfly.id" aria-label="View {{ butterfly.name }} details">
        {{ butterfly.name }}
      </RouterLink>

      <ButterflyImage
        @click="handleImageClick"
        :id="butterfly.id"
        :img="butterfly.img"
        :alt="butterfly.name"
        class="bcard-image"
      ></ButterflyImage>
    </div>

    <CounterWidget :id="id"></CounterWidget>
  </article>
</template>

<style scoped>
.bcard {
  background-color: var(--color-surface-elevated);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: all var(--transition-base);
  display: block;
  width: 100%;
}

.bcard:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.bcard:focus-within {
  box-shadow: var(--shadow-md), 0 0 0 3px color-mix(in srgb, var(--color-primary) 25%, transparent);
  border-color: var(--color-primary);
}

.bcard--pressed {
  transform: scale(0.98);
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.bcard-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-3);
  gap: var(--space-2);
}

.bcard-name {
  font-weight: var(--font-weight-semibold);
  font-size: var(--text-base);
  text-align: center;
  line-height: var(--leading-tight);
  width: 100%;
  display: block;
  padding: var(--space-1) 0;
  text-decoration: none;
  color: var(--color-text-primary);
}

.bcard-name:hover,
.bcard-name:focus {
  color: var(--color-primary);
  text-decoration: none;
}

.bcard-image {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: transform var(--transition-fast), border-color var(--transition-fast);
  border: 2px solid transparent;
}

.bcard-image:hover {
  transform: scale(1.02);
  border-color: color-mix(in srgb, var(--color-primary) 30%, transparent);
}

.bcard-image:active {
  transform: scale(0.98);
}

.bcard-image:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}
</style>