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
const showFlash = ref(false)

function handleImageClick() {
  isPressed.value = true
  butterfliesStore.increaseCount(butterfly.value.id)
  
  // Trigger vibration if supported
  if (navigator.vibrate) {
    navigator.vibrate(50)
  }
  
  // Trigger flash animation
  showFlash.value = true
  setTimeout(() => { showFlash.value = false }, 120)
  
  // Show undo toast
  showUndoToast(butterfly.value.id)
  
  // Reset press state after animation
  setTimeout(() => { isPressed.value = false }, 100)
}

function showUndoToast(butterflyId) {
  // Remove any existing toast
  const existingToast = document.querySelector('.undo-toast')
  if (existingToast) existingToast.remove()
  
  const toast = document.createElement('div')
  toast.className = 'undo-toast'
  toast.setAttribute('role', 'status')
  toast.setAttribute('aria-live', 'polite')
  toast.innerHTML = `
    <span>Added <strong>${butterfly.value.name}</strong></span>
    <button class="undo-btn" aria-label="Undo count">Undo</button>
  `
  
  const undoBtn = toast.querySelector('.undo-btn')
  undoBtn.addEventListener('click', () => {
    butterfliesStore.decreaseCount(butterflyId)
    toast.remove()
  })
  
  // Auto-remove after 3 seconds
  setTimeout(() => {
    if (toast.parentNode) toast.remove()
  }, 3000)
  
  document.body.appendChild(toast)
}
</script>

<template>
  <article class="bcard" :class="{ 'bcard--pressed': isPressed, 'bcard--flash': showFlash }">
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
  border: 2px solid var(--color-border);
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

/* Flash animation on count */
.bcard--flash {
  animation: card-flash var(--flash-duration) ease-out;
}

@keyframes card-flash {
  0% {
    border-color: var(--color-success);
    box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-success) 30%, transparent);
  }
  50% {
    border-color: var(--color-success);
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--color-success) 20%, transparent);
  }
  100% {
    border-color: var(--color-border);
    box-shadow: var(--shadow-sm);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bcard--flash {
    animation: none;
  }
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

/* Undo Toast */
.undo-toast {
  position: fixed;
  bottom: calc(var(--touch-target-comfortable) * 3 + var(--safe-bottom) + var(--space-3));
  left: 50%;
  transform: translateX(-50%) translateY(100px);
  opacity: 0;
  background-color: var(--color-surface-elevated);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: var(--space-3) var(--space-4);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  z-index: var(--z-toast);
  animation: toast-slide-in var(--transition-base) ease-out forwards;
  max-width: calc(100vw - var(--space-6));
}

@keyframes toast-slide-in {
  to {
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}

.undo-toast button.undo-btn {
  background-color: var(--color-primary);
  color: var(--color-primary-contrast);
  border: none;
  border-radius: var(--radius-md);
  padding: var(--space-1) var(--space-3);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  min-height: var(--touch-target-min);
  cursor: pointer;
  transition: background-color var(--transition-fast);
  white-space: nowrap;
}

.undo-toast button.undo-btn:hover {
  background-color: var(--color-primary-hover);
}

.undo-toast button.undo-btn:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .undo-toast {
    animation: none;
    transform: translateX(-50%) translateY(0);
    opacity: 1;
  }
}
</style>