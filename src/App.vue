
<script setup>
import AppSidebar from './components/AppSidebar.vue'
</script>

<template>
  <div class="app-layout">
    <AppSidebar />

    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.main-content {
  flex: 1;
  min-width: 0;
  padding: 55px 60px;
}

@media (max-width: 900px) {
  .main-content {
    padding: 35px 30px;
  }
}

@media (max-width: 600px) {
  .app-layout {
    flex-direction: column;
  }

  .main-content {
    width: 100%;
    padding: 25px 18px;
  }
}

@media (max-width: 360px) {
  .main-content {
    padding: 20px 14px;
  }
}
</style>
