<template>
  <div>
    <div class="page-header">
      <h2>Todos los Medicamentos</h2>
      <div style="display:flex; gap:12px; align-items:center;">
        <input class="form-control" style="width:220px;" placeholder="Buscar medicamento..." v-model="search" />
        <button class="btn btn-primary" @click="openCreate">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          Agregar Medicamento
        </button>
      </div>
    </div>

    <div class="card">
      <div v-if="loading" class="spinner-wrap">Cargando...</div>
      <div v-else-if="filteredRows.length === 0" class="empty-state">No hay medicamentos registrados.</div>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Medicamento</th>
              <th>Precio</th>
              <th>Existencia</th>
              <th>Presentación</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="med in filteredRows" :key="med.id_medicamento">
              <td>
                <div class="item-with-icon">
                  <div class="icon-box">
                    <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.6"/><path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
                  </div>
                  <div>
                    <div>{{ med.nombre_medicamento }}</div>
                    <div class="cell-sub">{{ med.venta_libre ? 'Venta libre' : 'Requiere receta' }}</div>
                  </div>
                </div>
              </td>
              <td>${{ Number(med.precio_venta).toFixed(2) }}</td>
              <td>
                {{ med.existencia_total_medicamento }} Item{{ med.existencia_total_medicamento === 1 ? '' : 's' }}
                <div class="cell-sub">Paquete de {{ med.cantidad_por_paquete }}</div>
              </td>
              <td>{{ med.presentacion?.nombre_presentacion || '—' }}</td>
              <td><StatusBadge :value="med.estado_medicamento" /></td>
              <td>
                <div class="row-actions">
                  <button class="btn-icon view" title="Ver" @click="viewRow(med)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.6"/></svg>
                  </button>
                  <button class="btn-icon edit" title="Editar" @click="openEdit(med)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M4 20h4L18.5 9.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
                  </button>
                  <button class="btn-icon delete" title="Eliminar" @click="askDelete(med)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-9 0 1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showForm" :title="editingRow ? 'Editar Medicamento' : 'Nuevo Medicamento'" @close="closeForm">
      <form @submit.prevent="submitForm">
        <div class="form-grid">
          <div class="form-group">
            <label>Nombre</label>
            <input class="form-control" v-model="form.nombre_medicamento" required />
          </div>
          <div class="form-group">
            <label>Código de barras</label>
            <input class="form-control" v-model="form.codigo_barras_medicamento" />
          </div>
          <div class="form-group">
            <label>Presentación</label>
            <select class="form-control" v-model="form.id_presentacion" required>
              <option value="" disabled>Selecciona una opción</option>
              <option v-for="p in presentaciones" :key="p.id_presentacion" :value="p.id_presentacion">{{ p.nombre_presentacion }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Componente activo</label>
            <input class="form-control" v-model="form.componente_activo" />
          </div>
          <div class="form-group">
            <label>Cantidad por paquete</label>
            <input class="form-control" type="number" v-model="form.cantidad_por_paquete" required />
          </div>
          <div class="form-group">
            <label>Existencia total</label>
            <input class="form-control" type="number" v-model="form.existencia_total_medicamento" required />
          </div>
          <div class="form-group">
            <label>Precio mayorista</label>
            <input class="form-control" type="number" step="0.01" v-model="form.precio_mayorista" required />
          </div>
          <div class="form-group">
            <label>Precio mínimo</label>
            <input class="form-control" type="number" step="0.01" v-model="form.precio_minimo" required />
          </div>
          <div class="form-group">
            <label>Precio de venta</label>
            <input class="form-control" type="number" step="0.01" v-model="form.precio_venta" required />
          </div>
          <div class="form-group">
            <label>Venta libre</label>
            <div class="form-check">
              <input type="checkbox" v-model="form.venta_libre" />
              <span>{{ form.venta_libre ? 'Sí' : 'No (requiere receta)' }}</span>
            </div>
          </div>
          <div class="form-group">
            <label>Estado</label>
            <div class="form-check">
              <input type="checkbox" v-model="form.estado_medicamento" />
              <span>{{ form.estado_medicamento ? 'Activo' : 'Inactivo' }}</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeForm">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
      </form>
    </Modal>

    <Modal v-if="rowToView" title="Detalle del Medicamento" @close="rowToView = null">
      <div class="form-grid">
        <p><strong>Nombre:</strong> {{ rowToView.nombre_medicamento }}</p>
        <p><strong>Código de barras:</strong> {{ rowToView.codigo_barras_medicamento || '—' }}</p>
        <p><strong>Presentación:</strong> {{ rowToView.presentacion?.nombre_presentacion || '—' }}</p>
        <p><strong>Componente activo:</strong> {{ rowToView.componente_activo || '—' }}</p>
        <p><strong>Precio de venta:</strong> ${{ Number(rowToView.precio_venta).toFixed(2) }}</p>
        <p><strong>Existencia:</strong> {{ rowToView.existencia_total_medicamento }}</p>
      </div>
    </Modal>

    <Modal v-if="rowToDelete" title="Confirmar eliminación" @close="rowToDelete = null">
      <p>¿Seguro que deseas eliminar <strong>{{ rowToDelete.nombre_medicamento }}</strong>?</p>
      <div class="modal-footer">
        <button class="btn btn-outline" @click="rowToDelete = null">Cancelar</button>
        <button class="btn btn-primary" style="background: var(--danger)" @click="confirmDelete">Eliminar</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '../services/api'
import Modal from '../components/ui/Modal.vue'
import StatusBadge from '../components/ui/StatusBadge.vue'

const rows = ref([])
const presentaciones = ref([])
const loading = ref(true)
const search = ref('')

const showForm = ref(false)
const editingRow = ref(null)
const form = ref({})
const rowToView = ref(null)
const rowToDelete = ref(null)

const filteredRows = computed(() => {
  if (!search.value.trim()) return rows.value
  const q = search.value.toLowerCase()
  return rows.value.filter((m) => m.nombre_medicamento.toLowerCase().includes(q))
})

function defaultForm() {
  return {
    nombre_medicamento: '',
    codigo_barras_medicamento: '',
    id_presentacion: '',
    componente_activo: '',
    cantidad_por_paquete: 1,
    existencia_total_medicamento: 0,
    precio_mayorista: 0,
    precio_minimo: 0,
    precio_venta: 0,
    venta_libre: true,
    estado_medicamento: true
  }
}

async function loadRows() {
  loading.value = true
  const { data } = await api.get('/medicamentos')
  rows.value = data.data
  loading.value = false
}

async function loadPresentaciones() {
  const { data } = await api.get('/presentaciones')
  presentaciones.value = data.data
}

function openCreate() {
  editingRow.value = null
  form.value = defaultForm()
  showForm.value = true
}

function openEdit(row) {
  editingRow.value = row
  form.value = { ...defaultForm(), ...row }
  showForm.value = true
}

function viewRow(row) {
  rowToView.value = row
}

function closeForm() {
  showForm.value = false
}

async function submitForm() {
  if (editingRow.value) {
    await api.put(`/medicamentos/${editingRow.value.id_medicamento}`, form.value)
  } else {
    await api.post('/medicamentos', form.value)
  }
  closeForm()
  await loadRows()
}

function askDelete(row) {
  rowToDelete.value = row
}

async function confirmDelete() {
  await api.delete(`/medicamentos/${rowToDelete.value.id_medicamento}`)
  rowToDelete.value = null
  await loadRows()
}

onMounted(async () => {
  await Promise.all([loadRows(), loadPresentaciones()])
})
</script>
