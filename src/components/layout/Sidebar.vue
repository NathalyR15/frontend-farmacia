<template>
  <aside class="sidebar">
    <div class="sidebar-logo">
      <span class="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
          <path d="M4 8h16l-1.5 10.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5L4 8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.8"/>
        </svg>
      </span>
      Farmacia
    </div>

    <div>
      <div class="sidebar-section-title">GENERAL</div>
      <nav class="sidebar-nav">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" class="sidebar-link" :class="{ active: isActive(item.to) }">
          <span v-html="item.icon"></span>
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </aside>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const icon = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="9" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="3" width="7" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="12" width="7" height="9" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="16" width="7" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/></svg>`,
  medicamento: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.6"/><path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  presentacion: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2v6M9 4h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7 8h10l1.2 10.4A2 2 0 0 1 16.2 21H7.8a2 2 0 0 1-2-2.6L7 8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  proveedor: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 7h11v9H3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 10h4l3 3v3h-7" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="18" r="1.6" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="18" r="1.6" stroke="currentColor" stroke-width="1.6"/></svg>`,
  compra: `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="20" r="1.4" stroke="currentColor" stroke-width="1.6"/><circle cx="18" cy="20" r="1.4" stroke="currentColor" stroke-width="1.6"/><path d="M3 4h2l2.4 11.2A2 2 0 0 0 9.35 17H18a2 2 0 0 0 2-1.6L21.5 8H6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  lote: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 3 8l9 5 9-5-9-5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  cliente: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.4" stroke="currentColor" stroke-width="1.6"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  venta: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8h6M9 12h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  usuario: `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M16 4.5a3 3 0 0 1 0 6M19 20c0-2.6-1.7-4.6-4-5.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  rol: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3 5 6v5c0 4.5 3 7.7 7 10 4-2.3 7-5.5 7-10V6l-7-3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  metodoPago: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2.2" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18" stroke="currentColor" stroke-width="1.6"/></svg>`,
  casaMedica: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 21V10l8-6 8 6v11" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 21v-6h6v6" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`
}

const navItems = [
  { to: '/', label: 'Dashboard', icon: icon.dashboard },
  { to: '/medicamentos', label: 'Medicamentos', icon: icon.medicamento },
  { to: '/presentaciones', label: 'Presentaciones', icon: icon.presentacion },
  { to: '/lotes', label: 'Lotes', icon: icon.lote },
  { to: '/proveedores', label: 'Proveedores', icon: icon.proveedor },
  { to: '/casas-medicas', label: 'Casas Médicas', icon: icon.casaMedica },
  { to: '/compras', label: 'Compras', icon: icon.compra },
  { to: '/clientes', label: 'Clientes', icon: icon.cliente },
  { to: '/ventas', label: 'Ventas', icon: icon.venta },
  { to: '/metodos-pago', label: 'Métodos de Pago', icon: icon.metodoPago },
  { to: '/usuarios', label: 'Usuarios', icon: icon.usuario },
  { to: '/roles', label: 'Roles', icon: icon.rol }
]

function isActive(path) {
  return path === '/' ? route.path === '/' : route.path.startsWith(path)
}
</script>
