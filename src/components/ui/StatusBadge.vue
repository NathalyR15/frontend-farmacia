<template>
  <span class="badge" :class="badgeClass">{{ label }}</span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: [String, Boolean], required: true }
})

const map = {
  true: { label: 'Activo', cls: 'badge-success' },
  false: { label: 'Inactivo', cls: 'badge-danger' },
  pendiente: { label: 'Pendiente', cls: 'badge-warning' },
  completada: { label: 'Completada', cls: 'badge-success' },
  cancelada: { label: 'Cancelada', cls: 'badge-danger' }
}

const key = computed(() => (typeof props.value === 'boolean' ? String(props.value) : props.value))
const label = computed(() => map[key.value]?.label ?? String(props.value))
const badgeClass = computed(() => map[key.value]?.cls ?? 'badge-neutral')
</script>
