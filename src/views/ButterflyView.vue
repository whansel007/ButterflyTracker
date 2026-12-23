<script setup>
import ButterflyImage from '@/components/ButterflyImage.vue';
import router from '@/router';

import { useButterfliesStore } from '@/stores/butterflies';
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const butterfliesStore = useButterfliesStore();
const route = useRoute();

const butterfly = computed(() => {
  return butterfliesStore.getButterfly(route.params.id);
});
</script>

<template>
  <div class="butterfly-detail">
    <header class="detail-header">
      <button class="btn btn-ghost btn-back" @click="router.back()" aria-label="Back to tracker">
        <span aria-hidden="true">←</span> Back
      </button>
    </header>

    <article class="detail-card card">
      <div class="card-body">
        <h1 class="detail-name text-center">{{ butterfly.name }}</h1>

        <div class="detail-image-wrapper">
          <ButterflyImage :img="butterfly.img" :alt="butterfly.name" class="detail-image"></ButterflyImage>
        </div>

        <dl class="detail-meta">
          <div class="detail-meta-item">
            <dt class="detail-label">Latin Name</dt>
            <dd class="detail-value">{{ butterfly.latinName }}</dd>
          </div>
        </dl>
      </div>
    </article>
  </div>
</template>

<style scoped>
.butterfly-detail {
  padding: var(--space-4);
  padding-bottom: calc(var(--touch-target-min) * 3 + var(--safe-bottom));
  max-width: 600px;
  margin: 0 auto;
}

.detail-header {
  margin-bottom: var(--space-4);
}

.btn-back {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
}

.detail-card {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border);
}

.detail-name {
  font-size: var(--text-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: var(--space-4);
}

.detail-image-wrapper {
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-4);
  background-color: var(--color-surface);
}

.detail-image {
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  display: block;
}

.detail-meta {
  display: grid;
  gap: var(--space-3);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.detail-meta-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

@media (min-width: 576px) {
  .detail-meta-item {
    flex-direction: row;
    align-items: center;
  }
}

.detail-label {
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-secondary);
  min-width: 100px;
}

.detail-value {
  font-size: var(--text-base);
  color: var(--color-text-primary);
  font-style: italic;
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .btn-back {
    transition: none;
  }
}
</style>