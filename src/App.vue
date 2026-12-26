<script setup>
import { ref, onMounted } from 'vue'
import NavBar from './components/NavBar.vue';

const isDark = ref(false)

function initTheme() {
  const saved = localStorage.getItem('theme');
  // Light "outdoor" theme is always the default unless user explicitly chose dark
  isDark.value = saved ? saved === 'dark' : false;
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light');
}

onMounted(() => {
  initTheme();
});
</script>

<template>
  <div class="app">
    <NavBar/>
    <main class="router-view-wrapper" role="main">
      <RouterView/>
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.router-view-wrapper {
  flex: 1;
  width: 100%;
}
</style>
