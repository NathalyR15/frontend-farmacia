<template>
  <div>
    <div class="stat-grid">
      <StatCard label="Total Ventas" :value="stats.totalVentas" :icon="icons.ventas" footer-text="Ver más" />
      <StatCard label="Clientes Registrados" :value="stats.totalClientes" :icon="icons.clientes" footer-text="Ver más" />
      <StatCard label="Medicamentos Activos" :value="stats.totalMedicamentos" :icon="icons.medicamentos" footer-text="Ver más" />
      <StatCard label="Monto Total Vendido" :value="formatMoney(stats.montoTotalVentas)" :icon="icons.monto" footer-text="Ver más" />
    </div>

    <div class="card">
      <div class="page-header" style="margin-bottom: 14px;">
        <h2>Resumen rápido</h2>
      </div>
      <p class="text-muted" style="margin: 0;">
        Compras registradas: <strong style="color: var(--text-primary);">{{ stats.totalCompras }}</strong>
        &nbsp;·&nbsp;
        Ventas completadas: <strong style="color: var(--text-primary);">{{ stats.ventasCompletadas }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import StatCard from '../components/ui/StatCard.vue'

const stats = ref({
  totalVentas: 0,
  totalClientes: 0,
  totalMedicamentos: 0,
  ventasCompletadas: 0,
  montoTotalVentas: 0,
  totalCompras: 0
})

const icons = {
  ventas: `<svg viewBox="0 0 24 24" fill="none"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  clientes: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.4" stroke="currentColor" stroke-width="1.6"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  medicamentos: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.6"/><path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  monto: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v10M9.5 9.5c0-1.1 1.1-2 2.5-2s2.5.7 2.5 1.7-.9 1.5-2.5 1.8-2.5.8-2.5 1.8S10.6 15 12 15s2.5-.9 2.5-2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`
}

function formatMoney(value) {
  return `$${Number(value || 0).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

onMounted(async () => {
  const { data } = await api.get('/dashboard/resumen')
  stats.value = data.data
})
</script>
