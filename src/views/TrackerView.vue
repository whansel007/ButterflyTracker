<script setup>
import ButterflyCard from '@/components/ButterflyCard.vue'
import { useButterfliesStore } from '@/stores/butterflies'
import { ref, computed } from 'vue'

const butterfliesStore = useButterfliesStore()

const filter = ref('')

function resetFilter() {
  filter.value = ''
}

const filteredButterflies = computed(() => {
  return butterfliesStore.butterflies.filter((b) =>
    b.name.toLowerCase().includes(filter.value.toLowerCase())
  )
})
</script>

<template>
  <div class="tracker-view">
    <!-- Slim Filter Bar -->
    <header class="filter-bar" aria-label="Butterfly filter">
      <div class="filter-grid">
        <label for="filter-input" class="filter-label">Filter</label>
        <input
          id="filter-input"
          v-model="filter"
          type="search"
          placeholder="Search butterflies..."
          class="filter-input"
          aria-describedby="filter-hint"
        >
        <button
          @click="resetFilter"
          class="btn btn-ghost btn-sm filter-clear"
          aria-label="Clear filter"
          :disabled="!filter"
        >
          <span aria-hidden="true">✕</span>
          <span class="sr-only">Clear filter</span>
        </button>
      </div>
      <p id="filter-hint" class="filter-hint" aria-live="polite">
        {{ filteredButterflies.length }} of {{ butterfliesStore.butterflies.length }} butterflies
      </p>
    </header>

    <!-- Butterfly Grid -->
    <section class="butterfly-grid" aria-label="Butterfly species">
      <div class="grid-container" v-if="filteredButterflies.length > 0">
        <div class="grid-col" v-for="b in filteredButterflies" :key="b.id">
          <ButterflyCard :id="b.id"></ButterflyCard>
        </div>
      </div>

      <!-- Empty State -->
      <div class="empty-state" v-else>
        <div class="empty-icon" aria-hidden="true">🦋</div>
        <h2 class="empty-title">No butterflies found</h2>
        <p class="empty-text" v-if="filter">
          Try adjusting your search or <button @click="resetFilter" class="btn btn-ghost btn-sm">clear the filter</button>.
        </p>
        <p class="empty-text" v-else>
          Add butterflies in the <router-link to="/List" class="link">List</router-link> view to get started.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tracker-view {
  padding: var(--space-4);
  padding-bottom: calc(var(--touch-target-comfortable) * 3 + var(--safe-bottom));
}

/* Slim Filter Bar - no longer a green header */
.filter-bar {
  padding: var(--space-3) var(--space-4);
  margin: calc(var(--space-4) * -1) calc(var(--space-4) * -1) var(--space-3);
  background-color: var(--color-surface);
  border-bottom: 2px solid var(--color-border);
  border-radius: 0;
  box-shadow: var(--shadow-sm);
}

.filter-grid {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: var(--space-2);
  align-items: center;
  max-width: 600px;
}

.filter-label {
  font-weight: var(--font-weight-medium);
  font-size: var(--text-base);
  white-space: nowrap;
  color: var(--color-text-primary);
}

.filter-input {
  background-color: var(--color-surface-elevated);
  border: 2px solid var(--color-border);
  color: var(--color-text-primary);
  min-height: var(--touch-target-comfortable);
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-base);
  border-radius: var(--radius-md);
}

/* Search placeholder - clearly visible with good contrast */
.filter-input::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}

.filter-input:hover {
  border-color: var(--color-border-strong);
}

.filter-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 25%, transparent);
  background-color: var(--color-surface-elevated);
}

.filter-clear {
  min-width: var(--touch-target-min);
  padding: var(--space-2);
  color: var(--color-text-secondary);
}

.filter-clear:hover:not(:disabled) {
  color: var(--color-primary);
  background-color: var(--color-primary-50);
}

/* Disabled clear button - clearly visible but clearly disabled */
.filter-clear:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  color: var(--color-text-muted);
}

.filter-hint {
  margin-top: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  text-align: center;
}

/* Grid */
.butterfly-grid {
  min-height: 200px;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
}

@media (min-width: 576px) {
  .grid-container {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 992px) {
  .grid-container {
    grid-template-columns: repeat(4, 1fr);
  }
}

.grid-col {
  display: contents;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-10) var(--space-4);
  text-align: center;
  color: var(--color-text-secondary);
}

.empty-icon {
  font-size: 4rem;
  line-height: 1;
  margin-bottom: var(--space-4);
  opacity: 0.5;
}

.empty-title {
  font-size: var(--text-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-2);
}

.empty-text {
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
  max-width: 280px;
}

.empty-text .link {
  color: var(--color-primary);
  font-weight: var(--font-weight-medium);
}

.empty-text .link:hover {
  text-decoration: underline;
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .filter-input,
  .filter-clear,
  .link {
    transition: none;
  }
}
</style>