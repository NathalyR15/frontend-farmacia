<template>
  <div>
    <div class="page-header">
      <h2>Historial de compras por cliente</h2>
      <select class="form-control" style="width: 260px;" v-model="idCliente" @change="cargarHistorial">
        <option value="" disabled>Selecciona un cliente</option>
        <option v-for="c in clientes" :key="c.id_cliente" :value="c.id_cliente">{{ c.nombre_cliente }}</option>
      </select>
    </div>

    <div v-if="!idCliente" class="card">
      <div class="empty-state">Selecciona un cliente para ver su historial de compras.</div>
    </div>

    <template v-else>
      <div class="stat-grid">
        <div class="card">
          <div class="stat-label">Total de compras</div>
          <div class="stat-value">{{ historial.ventas?.length || 0 }}</div>
        </div>
        <div class="card">
          <div class="stat-label">Total comprado (completadas)</div>
          <div class="stat-value">${{ Number(historial.totalComprado || 0).toFixed(2) }}</div>
        </div>
      </div>

      <div class="card">
        <div v-if="loading" class="spinner-wrap">Cargando...</div>
        <div v-else-if="!historial.ventas || historial.ventas.length === 0" class="empty-state">Este cliente no tiene compras registradas.</div>
        <div v-else class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Venta</th>
                <th>Fecha</th>
                <th>Productos</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="venta in historial.ventas" :key="venta.id_venta">
                <td>#V{{ venta.id_venta }}</td>
                <td>{{ venta.fecha_venta }}</td>
                <td>
                  <div v-for="d in venta.detalles" :key="d.id_detalle_venta" class="cell-sub">
                    {{ d.cantidad_detalle_venta }}x {{ d.medicamento?.nombre_medicamento || '—' }}
                  </div>
                </td>
                <td>${{ Number(venta.total_venta).toFixed(2) }}</td>
                <td><StatusBadge :value="venta.estado_venta" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import StatusBadge from '../components/ui/StatusBadge.vue'

const clientes = ref([])
const idCliente = ref('')
const historial = ref({})
const loading = ref(false)

async function cargarClientes() {
  const { data } = await api.get('/clientes')
  clientes.value = data.data
}

async function cargarHistorial() {
  if (!idCliente.value) return
  loading.value = true
  const { data } = await api.get(`/clientes/${idCliente.value}/historial`)
  historial.value = data.data
  loading.value = false
}

onMounted(cargarClientes)
</script>
