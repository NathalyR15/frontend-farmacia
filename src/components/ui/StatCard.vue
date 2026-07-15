<template>
  <div class="stat-card">
    <div class="stat-card-top">
      <div>
        <div class="stat-label">{{ label }}</div>
        <div class="stat-value">{{ value }}</div>
      </div>
      <div class="stat-icon" v-html="icon"></div>
    </div>
    <div class="stat-footer">
      <span class="stat-link">{{ footerText }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  icon: String,
  footerText: { type: String, default: 'Ver más' }
})
</script>
