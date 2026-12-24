<script setup>
import { useButterfliesStore } from '@/stores/butterflies';
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';

const butterfliesStore = useButterfliesStore();
const route = useRoute();
const isMobile = ref(false);
const isDark = ref(false);

function checkMobile() {
  isMobile.value = window.innerWidth < 768;
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  // Light "outdoor" theme is always the default unless user explicitly chose dark
  isDark.value = saved ? saved === 'dark' : false;
  applyTheme();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light');
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
}

function toggleTheme() {
  isDark.value = !isDark.value;
  applyTheme();
}

onMounted(() => {
  checkMobile();
  initTheme();
  window.addEventListener('resize', checkMobile);
});

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile);
});

const totalCount = computed(() => butterfliesStore.getTotalButterflyCount());

const navItems = [
  { path: '/', label: 'Track', icon: '🦋', ariaLabel: 'Butterfly tracker' },
  { path: '/List', label: 'List', icon: '📋', ariaLabel: 'Butterfly list' },
  { path: '/details', label: 'Details', icon: '📝', ariaLabel: 'Survey details' },
  { path: '/result', label: 'Results', icon: '📊', ariaLabel: 'Survey results', badge: totalCount }
];
</script>

<template>
  <!-- Mobile Bottom Tab Bar - Dark green footer -->
  <nav v-if="isMobile" class="mobile-tab-bar" role="navigation" aria-label="Main navigation">
    <ul class="tab-list">
      <li v-for="item in navItems" :key="item.path" class="tab-item">
        <RouterLink
          :to="item.path"
          class="tab-link"
          :class="{ active: route.path === item.path }"
          :aria-label="item.ariaLabel"
          :aria-current="route.path === item.path ? 'page' : undefined"
        >
          <span class="tab-icon" aria-hidden="true">{{ item.icon }}</span>
          <span class="tab-label">{{ item.label }}</span>
          <span
            v-if="item.badge !== undefined && item.badge > 0"
            class="tab-badge"
            :aria-label="item.badge + ' butterflies counted'"
          >
            {{ item.badge }}
          </span>
        </RouterLink>
      </li>
    </ul>
  </nav>

  <!-- Desktop Top Navbar -->
  <nav v-else class="desktop-navbar navbar navbar-expand-lg" role="navigation" aria-label="Main navigation">
    <div class="container-fluid">
      <RouterLink class="navbar-brand" to="/" aria-label="Butterfly Tracker home">
        <span aria-hidden="true">🦋</span> Tracker
      </RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li v-for="item in navItems" :key="item.path" class="nav-item">
            <RouterLink
              :to="item.path"
              class="nav-link"
              :class="{ active: route.path === item.path }"
              :aria-current="route.path === item.path ? 'page' : undefined"
            >
              <span aria-hidden="true">{{ item.icon }}</span> {{ item.label }}
              <span
                v-if="item.badge !== undefined && item.badge > 0"
                class="badge bg-primary ms-1"
                :aria-label="item.badge + ' butterflies counted'"
              >
                {{ item.badge }}
              </span>
            </RouterLink>
          </li>
        </ul>

        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <button
              @click="toggleTheme"
              class="nav-link theme-toggle"
              :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
              :aria-pressed="isDark"
            >
              <span aria-hidden="true">{{ isDark ? '☀️' : '🌙' }}</span>
              <span class="d-none d-sm-inline">{{ isDark ? 'Light' : 'Dark' }}</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* ===== Mobile Bottom Tab Bar ===== */
.mobile-tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: var(--z-sticky);
  background-color: var(--color-footer-bg);
  color: var(--color-footer-text);
  border-top: none;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.15);
  padding-bottom: var(--safe-bottom);
  padding-top: var(--space-2);
}

.tab-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  list-style: none;
  margin: 0;
  padding: 0;
}

.tab-item {
  display: flex;
  justify-content: center;
}

.tab-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-2) var(--space-3);
  color: var(--color-footer-text);
  text-decoration: none;
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
  min-height: var(--touch-target-min);
  min-width: var(--touch-target-min);
  border-radius: var(--radius-md);
  transition: color var(--transition-fast), background-color var(--transition-fast);
  position: relative;
}

/* Inactive tab labels - clearly visible */
.tab-link:hover,
.tab-link:focus {
  color: var(--color-footer-text);
  background-color: rgba(255, 255, 255, 0.1);
  text-decoration: none;
}

/* Active tab: white pill with dark green text */
.tab-link.active {
  color: var(--color-tab-active-text);
  background-color: var(--color-tab-active-bg);
}

.tab-link.active .tab-icon {
  transform: scale(1.1);
}

.tab-icon {
  font-size: var(--text-lg);
  line-height: 1;
  transition: transform var(--transition-fast);
}

.tab-label {
  white-space: nowrap;
}

.tab-badge {
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  font-size: 10px;
  font-weight: var(--font-weight-bold);
  line-height: 16px;
  color: var(--color-footer-bg);
  background-color: #ffffff;
  border-radius: var(--radius-full);
  transform: translate(50%, -50%);
}

/* ===== Desktop Navbar ===== */
.desktop-navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background-color: var(--color-header-bg) !important;
  color: var(--color-header-text);
  border-bottom: none;
  box-shadow: var(--shadow-sm);
  padding: var(--space-2) var(--space-4);
}

.desktop-navbar .navbar-brand {
  font-weight: var(--font-weight-semibold);
  font-size: var(--text-lg);
  color: var(--color-header-text) !important;
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.desktop-navbar .navbar-brand:hover {
  color: var(--color-header-text-muted) !important;
}

.desktop-navbar .nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3) !important;
  font-weight: var(--font-weight-medium);
  color: var(--color-header-text-muted) !important;
  border-radius: var(--radius-md);
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.desktop-navbar .nav-link:hover,
.desktop-navbar .nav-link:focus {
  color: var(--color-header-text) !important;
  background-color: rgba(255, 255, 255, 0.1);
}

.desktop-navbar .nav-link.active {
  color: var(--color-tab-active-text) !important;
  background-color: var(--color-tab-active-bg);
}

.desktop-navbar .badge {
  font-size: var(--text-xs);
  padding: 2px 6px;
}

.desktop-navbar .navbar-toggler {
  border: none;
  padding: var(--space-1);
}

.desktop-navbar .navbar-toggler:focus {
  box-shadow: none;
}

.desktop-navbar .navbar-toggler:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

/* Theme toggle button */
.theme-toggle {
  min-width: auto;
  padding: var(--space-2) var(--space-3) !important;
  background: transparent;
  border: 2px solid transparent;
  color: var(--color-header-text-muted) !important;
}

.theme-toggle:hover:not(:disabled),
.theme-toggle:focus {
  color: var(--color-header-text) !important;
  background-color: rgba(255, 255, 255, 0.1);
}

/* ===== Responsive ===== */
@media (min-width: 768px) {
  .mobile-tab-bar {
    display: none;
  }
}

@media (max-width: 767px) {
  .desktop-navbar {
    display: none;
  }
}

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  .tab-link,
  .tab-icon,
  .nav-link,
  .theme-toggle {
    transition: none;
  }
}
</style>