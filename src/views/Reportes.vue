<template>
  <div>
    <div class="page-header">
      <h2>Reportes</h2>
      <div style="display:flex; gap:12px; align-items:center;">
        <input class="form-control" type="date" v-model="desde" />
        <input class="form-control" type="date" v-model="hasta" />
        <button class="btn btn-primary" @click="cargarTodo">Aplicar</button>
      </div>
    </div>

    <div class="card">
      <div class="page-header" style="margin-bottom: 14px;">
        <h2>Ventas por período</h2>
      </div>
      <p class="text-muted">
        Total del período: <strong style="color: var(--text-primary);">${{ Number(ventas.totalGeneral || 0).toFixed(2) }}</strong>
      </p>
      <div v-if="ventas.detalle && ventas.detalle.length" class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Fecha</th><th>Cantidad de ventas</th><th>Monto</th></tr></thead>
          <tbody>
            <tr v-for="v in ventas.detalle" :key="v.fecha_venta">
              <td>{{ v.fecha_venta }}</td>
              <td>{{ v.cantidad_ventas }}</td>
              <td>${{ Number(v.monto_total).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">Sin ventas completadas en este período.</div>
    </div>

    <div class="card">
      <div class="page-header" style="margin-bottom: 14px;">
        <h2>Medicamentos más vendidos</h2>
      </div>
      <div v-if="masVendidos.length" class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Medicamento</th><th>Unidades vendidas</th><th>Monto</th></tr></thead>
          <tbody>
            <tr v-for="m in masVendidos" :key="m.id_medicamento">
              <td>{{ m.medicamento?.nombre_medicamento || '—' }}</td>
              <td>{{ m.total_unidades }}</td>
              <td>${{ Number(m.total_monto).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">Sin datos en este período.</div>
    </div>

    <div class="card">
      <div class="page-header" style="margin-bottom: 14px;">
        <h2>Compras por proveedor</h2>
      </div>
      <div v-if="comprasProveedor.length" class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Proveedor</th><th>Cantidad de compras</th><th>Total comprado</th></tr></thead>
          <tbody>
            <tr v-for="c in comprasProveedor" :key="c.id_proveedor">
              <td>{{ c.proveedor?.nombre_proveedor || '—' }}</td>
              <td>{{ c.cantidad_compras }}</td>
              <td>${{ Number(c.total_comprado).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">Sin compras en este período.</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

function hace30Dias() {
  const d = new Date()
  d.setDate(d.getDate() - 30)
  return d.toISOString().slice(0, 10)
}

const desde = ref(hace30Dias())
const hasta = ref(new Date().toISOString().slice(0, 10))

const ventas = ref({ totalGeneral: 0, detalle: [] })
const masVendidos = ref([])
const comprasProveedor = ref([])

async function cargarTodo() {
  const params = `?desde=${desde.value}&hasta=${hasta.value}`
  const [rv, rm, rc] = await Promise.all([
    api.get(`/reportes/ventas-periodo${params}`),
    api.get(`/reportes/medicamentos-mas-vendidos${params}`),
    api.get(`/reportes/compras-proveedor${params}`)
  ])
  ventas.value = rv.data.data
  masVendidos.value = rm.data.data.detalle
  comprasProveedor.value = rc.data.data.detalle
}

onMounted(cargarTodo)
</script>
