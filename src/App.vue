<script setup>
import NavBar from './components/NavBar.vue';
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
