<template>
  <div>
    <div class="page-header">
      <h2>Alertas del sistema</h2>
    </div>

    <div class="card">
      <div class="page-header" style="margin-bottom: 14px;">
        <h2>Medicamentos por vencer ({{ diasVencimiento }} días)</h2>
      </div>
      <div v-if="loadingVencer" class="spinner-wrap">Cargando...</div>
      <div v-else-if="porVencer.length === 0" class="empty-state">No hay lotes próximos a vencer.</div>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Medicamento</th>
              <th>Lote</th>
              <th>Vencimiento</th>
              <th>Existencia</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="lote in porVencer" :key="lote.id_lote">
              <td>{{ lote.medicamento?.nombre_medicamento || '—' }}</td>
              <td>#L{{ lote.id_lote }}</td>
              <td>{{ lote.fecha_vencimiento }}</td>
              <td>{{ lote.existencia_lote }}</td>
              <td>
                <button class="btn btn-outline" style="padding: 4px 10px; font-size: 12px;" @click="abrirBaja(lote)">
                  Dar de baja
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="page-header" style="margin-bottom: 14px;">
        <h2>Medicamentos con stock bajo</h2>
      </div>
      <div v-if="loadingStock" class="spinner-wrap">Cargando...</div>
      <div v-else-if="stockBajo.length === 0" class="empty-state">Todo el inventario está por encima del mínimo.</div>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Medicamento</th>
              <th>Existencia actual</th>
              <th>Stock mínimo</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="med in stockBajo" :key="med.id_medicamento">
              <td>{{ med.nombre_medicamento }}</td>
              <td>{{ med.existencia_total_medicamento }}</td>
              <td>{{ med.stock_minimo_medicamento }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="loteABaja" title="Dar de baja lote" @close="loteABaja = null">
      <p>
        Vas a dar de baja el lote <strong>#L{{ loteABaja.id_lote }}</strong>
        de <strong>{{ loteABaja.medicamento?.nombre_medicamento }}</strong>.
        Esto descontará <strong>{{ loteABaja.existencia_lote }}</strong> unidades del inventario.
      </p>
      <div class="form-group">
        <label>Motivo</label>
        <select class="form-control" v-model="motivoBaja">
          <option value="Medicamento vencido">Medicamento vencido</option>
          <option value="Medicamento dañado">Medicamento dañado</option>
          <option value="Otro">Otro</option>
        </select>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline" @click="loteABaja = null">Cancelar</button>
        <button class="btn btn-primary" style="background: var(--danger)" @click="confirmarBaja">Confirmar baja</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import Modal from '../components/ui/Modal.vue'

const porVencer = ref([])
const stockBajo = ref([])
const loadingVencer = ref(true)
const loadingStock = ref(true)
const diasVencimiento = ref(30)

const loteABaja = ref(null)
const motivoBaja = ref('Medicamento vencido')

async function cargarConfiguracion() {
  try {
    const { data } = await api.get('/configuracion')
    diasVencimiento.value = data.data.dias_alerta_vencimiento
  } catch {
    diasVencimiento.value = 30
  }
}

async function cargarPorVencer() {
  loadingVencer.value = true
  const { data } = await api.get(`/lotes/alertas/por-vencer?dias=${diasVencimiento.value}`)
  porVencer.value = data.data
  loadingVencer.value = false
}

async function cargarStockBajo() {
  loadingStock.value = true
  const { data } = await api.get('/medicamentos/alertas/stock-bajo')
  stockBajo.value = data.data
  loadingStock.value = false
}

function abrirBaja(lote) {
  loteABaja.value = lote
  motivoBaja.value = 'Medicamento vencido'
}

async function confirmarBaja() {
  await api.patch(`/lotes/${loteABaja.value.id_lote}/baja`, { motivo: motivoBaja.value })
  loteABaja.value = null
  await Promise.all([cargarPorVencer(), cargarStockBajo()])
}

onMounted(async () => {
  await cargarConfiguracion()
  await Promise.all([cargarPorVencer(), cargarStockBajo()])
})
</script>
