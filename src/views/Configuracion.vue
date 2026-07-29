<template>
  <div>
    <div class="page-header">
      <h2>Configuración general</h2>
    </div>

    <div class="card" style="max-width: 480px;">
      <div v-if="loading" class="spinner-wrap">Cargando...</div>
      <form v-else @submit.prevent="guardar">
        <div class="form-grid">
          <div class="form-group">
            <label>Nombre de la farmacia</label>
            <input class="form-control" v-model="form.nombre_farmacia" required />
          </div>
          <div class="form-group">
            <label>Moneda</label>
            <input class="form-control" v-model="form.moneda_configuracion" required />
          </div>
          <div class="form-group">
            <label>Días de anticipación para alertar vencimientos</label>
            <input class="form-control" type="number" min="1" v-model="form.dias_alerta_vencimiento" required />
          </div>
          <div class="form-group">
            <label>Stock mínimo por defecto (referencia)</label>
            <input class="form-control" type="number" min="0" v-model="form.stock_minimo_default" required />
          </div>
        </div>

        <p v-if="guardado" style="color: var(--success, #16a34a); font-size: 13px;">Configuración guardada correctamente.</p>

        <div class="modal-footer" style="justify-content: flex-start; padding-left: 0;">
          <button type="submit" class="btn btn-primary" :disabled="saving">
            {{ saving ? 'Guardando...' : 'Guardar cambios' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

const loading = ref(true)
const saving = ref(false)
const guardado = ref(false)
const form = ref({
  nombre_farmacia: '',
  moneda_configuracion: '',
  dias_alerta_vencimiento: 30,
  stock_minimo_default: 10
})

async function cargar() {
  loading.value = true
  const { data } = await api.get('/configuracion')
  form.value = { ...form.value, ...data.data }
  loading.value = false
}

async function guardar() {
  saving.value = true
  guardado.value = false
  try {
    await api.put('/configuracion', form.value)
    guardado.value = true
  } finally {
    saving.value = false
  }
}

onMounted(cargar)
</script>
