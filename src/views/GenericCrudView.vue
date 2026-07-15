<template>
  <div>
    <div class="page-header">
      <h2>{{ config.title }}</h2>
      <button class="btn btn-primary" @click="openCreate">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        Agregar {{ config.entityName }}
      </button>
    </div>

    <div class="card">
      <div v-if="loading" class="spinner-wrap">Cargando...</div>
      <div v-else-if="rows.length === 0" class="empty-state">No hay registros todavía.</div>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th v-for="col in config.columns" :key="col.key">{{ col.label }}</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row[config.pk]">
              <td v-for="col in config.columns" :key="col.key">
                <StatusBadge v-if="col.type === 'boolean' || col.type === 'enum'" :value="getNested(row, col.key)" />
                <span v-else>{{ formatValue(getNested(row, col.key), col) }}</span>
              </td>
              <td>
                <div class="row-actions">
                  <button class="btn-icon edit" title="Editar" @click="openEdit(row)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M4 20h4L18.5 9.5a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4 16v4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
                  </button>
                  <button class="btn-icon delete" title="Eliminar" @click="askDelete(row)">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-9 0 1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showForm" :title="editingRow ? `Editar ${config.entityName}` : `Nuevo ${config.entityName}`" @close="closeForm">
      <form @submit.prevent="submitForm">
        <div class="form-grid">
          <div class="form-group" v-for="field in config.fields" :key="field.key">
            <label>{{ field.label }}</label>

            <select v-if="field.type === 'select'" class="form-control" v-model="form[field.key]" required>
              <option value="" disabled>Selecciona una opción</option>
              <option v-for="opt in selectOptions[field.key] || []" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>

            <div v-else-if="field.type === 'boolean'" class="form-check">
              <input type="checkbox" v-model="form[field.key]" />
              <span>{{ form[field.key] ? 'Activo' : 'Inactivo' }}</span>
            </div>

            <input
              v-else
              class="form-control"
              :type="field.type === 'password' ? 'password' : (field.type || 'text')"
              v-model="form[field.key]"
              :placeholder="field.type === 'password' && editingRow ? 'Dejar en blanco para no cambiar' : ''"
              :required="field.required && !(field.type === 'password' && editingRow)"
            />
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-outline" @click="closeForm">Cancelar</button>
          <button type="submit" class="btn btn-primary">Guardar</button>
        </div>
      </form>
    </Modal>

    <Modal v-if="rowToDelete" title="Confirmar eliminación" @close="rowToDelete = null">
      <p>¿Seguro que deseas eliminar este registro? Esta acción no se puede deshacer.</p>
      <div class="modal-footer">
        <button class="btn btn-outline" @click="rowToDelete = null">Cancelar</button>
        <button class="btn btn-primary" style="background: var(--danger)" @click="confirmDelete">Eliminar</button>
      </div>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'
import Modal from '../components/ui/Modal.vue'
import StatusBadge from '../components/ui/StatusBadge.vue'

const route = useRoute()
const config = ref(route.meta.crud)

const rows = ref([])
const loading = ref(true)
const showForm = ref(false)
const editingRow = ref(null)
const form = ref({})
const rowToDelete = ref(null)
const selectOptions = ref({})

function getNested(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : ''), obj)
}

function formatValue(value, col) {
  if (col.money) return `$${Number(value || 0).toFixed(2)}`
  return value === '' || value === null || value === undefined ? '—' : value
}

async function loadRows() {
  loading.value = true
  const { data } = await api.get(config.value.endpoint)
  rows.value = data.data
  loading.value = false
}

async function loadSelectOptions() {
  const opts = {}
  for (const field of config.value.fields) {
    if (field.type === 'select' && field.optionsEndpoint) {
      const { data } = await api.get(field.optionsEndpoint)
      opts[field.key] = data.data.map((item) => ({
        value: item[field.optionValue],
        label: item[field.optionLabel]
      }))
    }
  }
  selectOptions.value = opts
}

function defaultForm() {
  const obj = {}
  for (const field of config.value.fields) {
    obj[field.key] = field.type === 'boolean' ? (field.default ?? true) : ''
  }
  return obj
}

function openCreate() {
  editingRow.value = null
  form.value = defaultForm()
  showForm.value = true
}

function openEdit(row) {
  editingRow.value = row
  const obj = {}
  for (const field of config.value.fields) {
    obj[field.key] = field.type === 'password' ? '' : row[field.key]
  }
  form.value = obj
  showForm.value = true
}

function closeForm() {
  showForm.value = false
  editingRow.value = null
}

async function submitForm() {
  const payload = { ...form.value }
  if (editingRow.value) {
    await api.put(`${config.value.endpoint}/${editingRow.value[config.value.pk]}`, payload)
  } else {
    await api.post(config.value.endpoint, payload)
  }
  closeForm()
  await loadRows()
}

function askDelete(row) {
  rowToDelete.value = row
}

async function confirmDelete() {
  await api.delete(`${config.value.endpoint}/${rowToDelete.value[config.value.pk]}`)
  rowToDelete.value = null
  await loadRows()
}

async function init() {
  config.value = route.meta.crud
  await Promise.all([loadRows(), loadSelectOptions()])
}

onMounted(init)
watch(() => route.path, init)
</script>
