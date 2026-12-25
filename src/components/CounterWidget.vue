<script setup>
import { defineProps, ref } from 'vue';
import { computed } from 'vue';

import { useButterfliesStore } from '@/stores/butterflies';

const butterfliesStore = useButterfliesStore();

const props = defineProps({
  id: Number,
});

const count = computed(() => {
  return butterfliesStore.getButterfly(props.id).count;
});

const showPop = ref(false);

function handleIncrement() {
  showPop.value = true;
  butterfliesStore.increaseCount(props.id);
  
  // Trigger vibration if supported
  if (navigator.vibrate) {
    navigator.vibrate(50);
  }
  
  setTimeout(() => { showPop.value = false }, 150);
}

function handleDecrement() {
  if (count.value > 0) {
    butterfliesStore.decreaseCount(props.id);
    
    // Light vibration for decrement
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
  }
}
</script>

<template>
  <div class="counter-widget" :class="{ 'counter-widget--pop': showPop }">
    <ul class="counter-controls" role="group" :aria-label="`Count for ${butterfliesStore.getButterfly(id).name}`">
      <li>
        <button
          id="decrement"
          @click="handleDecrement"
          :disabled="count <= 0"
          class="counter-btn counter-btn--decrement"
          aria-label="Decrease count"
        >
          <span aria-hidden="true">−</span>
          <span class="sr-only">Decrease</span>
        </button>
      </li>
      <li class="counter-display" :aria-live="count > 0 ? 'polite' : 'off'">
        {{ count }}
      </li>
      <li>
        <button
          id="increment"
          @click="handleIncrement"
          class="counter-btn counter-btn--increment"
          aria-label="Increase count"
        >
          <span aria-hidden="true">+</span>
          <span class="sr-only">Increase</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.counter-widget {
  width: 100%;
  margin: var(--space-2) 0;
}

.counter-widget--pop .counter-display {
  animation: pop var(--transition-base) ease-out;
}

@keyframes pop {
  0% { transform: scale(1); }
  50% { transform: scale(1.25); color: var(--color-primary); }
  100% { transform: scale(1); }
}

.counter-controls {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--space-3);
}

.counter-display {
  font-size: var(--text-xl);
  font-weight: var(--font-weight-bold);
  font-variant-numeric: tabular-nums;
  min-width: 2.5ch;
  text-align: center;
  color: var(--color-text-primary);
  line-height: 1;
}

.counter-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--touch-target-min);
  height: var(--touch-target-min);
  min-width: var(--touch-target-min);
  padding: 0;
  font-size: var(--text-xl);
  line-height: 1;
  border-radius: var(--radius-full);
  border: 2px solid;
  transition: all var(--transition-fast);
}

.counter-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Disabled decrement button - clearly visible but clearly disabled */
.counter-btn--decrement:disabled {
  background-color: var(--color-surface) !important;
  border-color: var(--color-border) !important;
  color: var(--color-text-muted) !important;
  opacity: 1;
}

.counter-btn--increment {
  background-color: var(--color-primary) !important;
  border-color: var(--color-primary) !important;
  color: var(--color-primary-contrast) !important;
}

.counter-btn--increment:hover:not(:disabled) {
  background-color: var(--color-primary-hover) !important;
  border-color: var(--color-primary-hover) !important;
  transform: scale(1.05);
}

.counter-btn--increment:active:not(:disabled) {
  transform: scale(0.95);
}

.counter-btn--decrement {
  background-color: var(--color-surface-elevated) !important;
  border-color: var(--color-border) !important;
  color: var(--color-danger) !important;
}

.counter-btn--decrement:hover:not(:disabled) {
  background-color: var(--color-danger-bg) !important;
  border-color: var(--color-danger) !important;
  color: var(--color-danger) !important;
}

.counter-btn--decrement:active:not(:disabled) {
  transform: scale(0.95);
}

/* Focus states for accessibility */
.counter-btn:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .counter-btn,
  .counter-display {
    transition: none;
    animation: none;
  }
}
</style>