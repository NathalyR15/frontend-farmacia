<template>
  <div v-if="isLogin">
    <router-view />
  </div>
  <div v-else class="app-shell">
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
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/layout/Sidebar.vue'
import Topbar from './components/layout/Topbar.vue'

const route = useRoute()
const isLogin = computed(() => route.name === 'login')
</script>
