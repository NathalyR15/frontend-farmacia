<template>
  <div class="app-shell">
    <Sidebar />
    <div class="app-main">
      <Topbar />
      <div class="app-content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from './components/layout/Sidebar.vue'
import Topbar from './components/layout/Topbar.vue'
</script>
