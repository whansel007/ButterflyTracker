<script setup>
import { ref } from 'vue';
import CounterWidget from '@/components/CounterWidget.vue';
import DeleteButton from '@/components/DeleteButton.vue';
import { useButterfliesStore } from '@/stores/butterflies';
import { RouterLink } from 'vue-router';

const butterfliesStore = useButterfliesStore();

const newButterflyName = ref('');

function addButterfly() {
  const name = newButterflyName.value.trim();
  if (name) {
    butterfliesStore.addButterfly(name);
    newButterflyName.value = '';
  }
}
</script>

<template>
  <div class="list-view">
    <header class="list-header">
      <h1>Butterflies List</h1>
      <p class="text-muted">Manage your local butterfly database</p>
    </header>

    <!-- Add Butterfly Form -->
    <section class="add-butterfly card mb-4">
      <div class="card-body">
        <div class="add-form">
          <label for="new-butterfly-name" class="sr-only">Butterfly name</label>
          <input
            id="new-butterfly-name"
            type="text"
            v-model="newButterflyName"
            placeholder="Butterfly name"
            class="form-input"
            aria-label="New butterfly name"
          >
          <button
            @click="addButterfly"
            class="btn btn-primary"
            :disabled="!newButterflyName.trim()"
            aria-label="Add butterfly"
          >
            <span aria-hidden="true">+</span>
            <span>Add</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Butterfly List -->
    <section class="butterfly-list" aria-label="Butterfly species list">
      <!-- Mobile: Card layout -->
      <div class="list-cards d-lg-none" v-if="butterfliesStore.butterflies.length > 0">
        <article class="list-card card" v-for="b in butterfliesStore.butterflies" :key="b.id">
          <div class="card-body">
            <div class="list-card-header">
              <RouterLink class="list-card-name" :to="'/butterfly/' + b.id">
                {{ b.name }}
              </RouterLink>
              <DeleteButton @delete="butterfliesStore.deleteButterfly(b.id)" :aria-label="`Delete ${b.name}`" />
            </div>
            <div class="list-card-counter">
              <CounterWidget :id="b.id"></CounterWidget>
            </div>
          </div>
        </article>
      </div>

      <!-- Desktop: Table layout -->
      <div class="list-table d-none d-lg-block" v-if="butterfliesStore.butterflies.length > 0">
        <div class="table-responsive">
          <table class="table table-hover" aria-label="Butterfly species with counts">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col" class="text-center">Count</th>
                <th scope="col" class="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="b in butterfliesStore.butterflies" :key="b.id">
                <td>
                  <RouterLink class="fw-medium" :to="'/butterfly/' + b.id">
                    {{ b.name }}
                  </RouterLink>
                </td>
                <td class="text-center">
                  <CounterWidget :id="b.id"></CounterWidget>
                </td>
                <td class="text-end">
                  <DeleteButton @delete="butterfliesStore.deleteButterfly(b.id)" :aria-label="`Delete ${b.name}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Empty State -->
      <div class="empty-state text-center py-5" v-else>
        <div class="empty-icon" aria-hidden="true">📋</div>
        <h3 class="mt-3">No butterflies yet</h3>
        <p class="text-muted">Add your first butterfly above to start tracking.</p>
      </div>
    </section>

    <!-- Reset Database -->
    <section class="reset-section mt-4" v-if="butterfliesStore.butterflies.length > 0">
      <button
        @click="butterfliesStore.resetDatabase"
        class="btn btn-danger-outline w-100 w-lg-auto"
        aria-label="Reset all butterfly data"
      >
        <span aria-hidden="true">🗑️</span>
        Reset Database
      </button>
      <p class="text-muted small mt-2 text-center text-lg-start">
        This will remove all butterflies and their counts permanently.
      </p>
    </section>
  </div>
</template>

<style scoped>
.list-view {
  padding: var(--space-4);
  padding-bottom: calc(var(--touch-target-min) * 3 + var(--safe-bottom));
}

.list-header {
  margin-bottom: var(--space-4);
  text-align: center;
}

.list-header h1 {
  margin-bottom: var(--space-1);
}

.add-butterfly {
  box-shadow: var(--shadow-sm);
  border-color: var(--color-border);
}

.add-form {
  display: flex;
  gap: var(--space-2);
}

.add-form .form-input {
  flex: 1;
  min-width: 0;
}

.add-form .btn {
  white-space: nowrap;
  min-width: 100px;
}

/* Mobile Card Layout */
.list-card {
  margin-bottom: var(--space-3);
  border-color: var(--color-border);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-fast), border-color var(--transition-fast);
}

.list-card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.list-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--color-border);
}

.list-card-name {
  font-weight: var(--font-weight-semibold);
  font-size: var(--text-lg);
  color: var(--color-text-primary);
  text-decoration: none;
  flex: 1;
  min-width: 0;
}

.list-card-name:hover {
  color: var(--color-primary);
}

.list-card-counter {
  display: flex;
  justify-content: center;
}

/* Desktop Table */
.table-responsive {
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.table {
  margin-bottom: 0;
  background-color: var(--color-surface-elevated);
}

.table thead {
  background-color: var(--color-surface);
}

.table th {
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  border-bottom: 2px solid var(--color-border);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-sm);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.table td {
  padding: var(--space-3) var(--space-4);
  vertical-align: middle;
  border-color: var(--color-border);
}

.table tbody tr {
  transition: background-color var(--transition-fast);
}

.table tbody tr:hover {
  background-color: var(--color-surface);
}

.table td:first-child {
  font-weight: var(--font-weight-medium);
}

/* Reset Section */
.reset-section {
  text-align: center;
}

.reset-section .btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.reset-section .btn span:first-child {
  font-size: var(--text-lg);
}

/* Empty State */
.empty-state {
  padding: var(--space-8) var(--space-4);
}

.empty-icon {
  font-size: 3rem;
  line-height: 1;
  opacity: 0.4;
}

.empty-state h3 {
  font-size: var(--text-xl);
  color: var(--color-text-primary);
}

.empty-state p {
  font-size: var(--text-base);
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .list-card,
  .table tbody tr,
  .btn {
    transition: none;
  }
}
</style>