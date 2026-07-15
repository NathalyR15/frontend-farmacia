<template>
  <header class="topbar">
    <div class="topbar-title">{{ pageTitle }}</div>
    <div class="topbar-actions">
      <button class="topbar-icon-btn" title="Notificaciones">
        <svg viewBox="0 0 24 24" fill="none"><path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 18a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.6"/></svg>
      </button>
      <button class="topbar-icon-btn" title="Configuración">
        <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M19 12a7 7 0 0 0-.1-1.1l2-1.5-2-3.4-2.3.8a7 7 0 0 0-1.9-1.1L14.3 3H9.7l-.4 2.7a7 7 0 0 0-1.9 1.1l-2.3-.8-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .7.1 1.1l-2 1.5 2 3.4 2.3-.8c.6.5 1.2.8 1.9 1.1l.4 2.7h4.6l.4-2.7c.7-.3 1.3-.6 1.9-1.1l2.3.8 2-3.4-2-1.5c.1-.4.1-.7.1-1.1Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
      </button>
      <div class="topbar-search">
        <svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.2-3.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <input type="text" placeholder="Buscar..." />
      </div>
      <div class="topbar-avatar">AD</div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pageTitle = computed(() => route.meta.title || 'Panel')
</script>
