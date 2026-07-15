<template>
  <div>
    <div class="stat-grid">
      <div class="card">
        <div class="stat-label">Total Ventas</div>
        <div class="stat-value">{{ rows.length }}</div>
      </div>
      <div class="card">
        <div class="stat-label">Pendientes</div>
        <div class="stat-value">{{ countByEstado('pendiente') }}</div>
      </div>
      <div class="card">
        <div class="stat-label">Completadas</div>
        <div class="stat-value">{{ countByEstado('completada') }}</div>
      </div>
      <div class="card">
        <div class="stat-label">Canceladas</div>
        <div class="stat-value">{{ countByEstado('cancelada') }}</div>
      </div>
    </div>

    <div class="card">
      <div class="page-header">
        <h2>Todas las Ventas</h2>
        <button class="btn btn-primary" @click="openCreate">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          Nueva Venta
        </button>
      </div>

      <div v-if="loading" class="spinner-wrap">Cargando...</div>
      <div v-else-if="rows.length === 0" class="empty-state">No hay ventas registradas.</div>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Venta ID</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="venta in rows" :key="venta.id_venta">
              <td>#V{{ venta.id_venta }}</td>
              <td>
                <div class="item-with-icon">
                  <div class="avatar-circle">{{ initials(venta.cliente?.nombre_cliente) }}</div>
                  {{ venta.cliente?.nombre_cliente || '—' }}
                </div>
              </td>
              <td>{{ venta.fecha_venta }}</td>
              <td>${{ Number(venta.total_venta).toFixed(2) }}</td>
              <td><StatusBadge :value="venta.estado_venta" /></td>
              <td>
                <div class="row-actions">
                  <button class="btn-icon edit" title="Editar" @click="openEdit(venta)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M4 20h4L18.5 9.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
                  </button>
                  <button class="btn-icon delete" title="Eliminar" @click="askDelete(venta)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-9 0 1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showForm" :title="editingRow ? 'Editar Venta' : 'Nueva Venta'" @close="closeForm">
      <form @submit.prevent="submitForm">
        <div class="form-grid">
          <div class="form-group">
            <label>Cliente</label>
            <select class="form-control" v-model="form.id_cliente" required>
              <option value="" disabled>Selecciona un cliente</option>
              <option v-for="c in clientes" :key="c.id_cliente" :value="c.id_cliente">{{ c.nombre_cliente }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Usuario (vendedor)</label>
            <select class="form-control" v-model="form.id_usuario" required>
              <option value="" disabled>Selecciona un usuario</option>
              <option v-for="u in usuarios" :key="u.id_usuario" :value="u.id_usuario">{{ u.nombre_usuario }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>Fecha de venta</label>
            <input class="form-control" type="date" v-model="form.fecha_venta" required />
          </div>
          <div class="form-group">
            <label>Total</label>
            <input class="form-control" type="number" step="0.01" v-model="form.total_venta" required />
          </div>
          <div class="form-group">
            <label>Estado</label>
            <select class="form-control" v-model="form.estado_venta" required>
              <option value="pendiente">Pendiente</option>
              <option value="completada">Completada</option>
              <option value="cancelada">Cancelada</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeForm">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
      </form>
    </Modal>

    <Modal v-if="rowToDelete" title="Confirmar eliminación" @close="rowToDelete = null">
      <p>¿Seguro que deseas eliminar la venta <strong>#V{{ rowToDelete.id_venta }}</strong>?</p>
      <div class="modal-footer">
        <button class="btn btn-outline" @click="rowToDelete = null">Cancelar</button>
        <button class="btn btn-primary" style="background: var(--danger)" @click="confirmDelete">Eliminar</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import Modal from '../components/ui/Modal.vue'
import StatusBadge from '../components/ui/StatusBadge.vue'

const rows = ref([])
const clientes = ref([])
const usuarios = ref([])
const loading = ref(true)

const showForm = ref(false)
const editingRow = ref(null)
const form = ref({})
const rowToDelete = ref(null)

function initials(name) {
  if (!name) return '?'
  return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
}

function countByEstado(estado) {
  return rows.value.filter((v) => v.estado_venta === estado).length
}

function defaultForm() {
  return {
    id_cliente: '',
    id_usuario: '',
    fecha_venta: new Date().toISOString().slice(0, 10),
    total_venta: 0,
    estado_venta: 'pendiente'
  }
}

async function loadRows() {
  loading.value = true
  const { data } = await api.get('/ventas')
  rows.value = data.data
  loading.value = false
}

async function loadRelated() {
  const [c, u] = await Promise.all([api.get('/clientes'), api.get('/usuarios')])
  clientes.value = c.data.data
  usuarios.value = u.data.data
}

function openCreate() {
  editingRow.value = null
  form.value = defaultForm()
  showForm.value = true
}

function openEdit(row) {
  editingRow.value = row
  form.value = {
    id_cliente: row.id_cliente,
    id_usuario: row.id_usuario,
    fecha_venta: row.fecha_venta,
    total_venta: row.total_venta,
    estado_venta: row.estado_venta
  }
  showForm.value = true
}

function closeForm() {
  showForm.value = false
}

async function submitForm() {
  if (editingRow.value) {
    await api.put(`/ventas/${editingRow.value.id_venta}`, form.value)
  } else {
    await api.post('/ventas', form.value)
  }
  closeForm()
  await loadRows()
}

function askDelete(row) {
  rowToDelete.value = row
}

async function confirmDelete() {
  await api.delete(`/ventas/${rowToDelete.value.id_venta}`)
  rowToDelete.value = null
  await loadRows()
}

onMounted(async () => {
  await Promise.all([loadRows(), loadRelated()])
})
</script>
