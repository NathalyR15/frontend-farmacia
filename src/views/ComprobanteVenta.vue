<template>
  <div>
    <div class="page-header no-print">
      <h2>Comprobante de venta</h2>
      <button class="btn btn-primary" @click="imprimir">Imprimir</button>
    </div>

    <div v-if="loading" class="spinner-wrap">Cargando...</div>
    <div v-else-if="venta" class="card comprobante">
      <div class="comprobante-header">
        <h2>Comprobante de venta</h2>
        <p>#V{{ venta.id_venta }} · {{ venta.fecha_venta }}</p>
      </div>

      <div class="comprobante-info">
        <p><strong>Cliente:</strong> {{ venta.cliente?.nombre_cliente || '—' }}</p>
        <p><strong>Atendido por:</strong> {{ venta.usuario?.nombre_usuario || '—' }}</p>
        <p><strong>Estado:</strong> {{ venta.estado_venta }}</p>
      </div>

      <table class="data-table">
        <thead>
          <tr><th>Medicamento</th><th>Cantidad</th><th>Subtotal</th></tr>
        </thead>
        <tbody>
          <tr v-for="d in venta.detalles" :key="d.id_detalle_venta">
            <td>{{ d.medicamento?.nombre_medicamento || '—' }}</td>
            <td>{{ d.cantidad_detalle_venta }}</td>
            <td>${{ Number(d.subtotal_detalle_venta).toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>

      <div class="comprobante-total">
        Total: ${{ Number(venta.total_venta).toFixed(2) }}
      </div>
    </div>
    <div v-else class="empty-state">No se encontró la venta.</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const venta = ref(null)
const loading = ref(true)

function imprimir() {
  window.print()
}

onMounted(async () => {
  const { data } = await api.get(`/ventas/${route.params.id}`)
  venta.value = data.data
  loading.value = false
})
</script>

<style scoped>
.comprobante-header { margin-bottom: 16px; }
.comprobante-info p { margin: 4px 0; }
.comprobante-total { margin-top: 16px; font-weight: 700; font-size: 16px; text-align: right; }
@media print {
  .no-print, .sidebar, .topbar { display: none !important; }
}
</style>
