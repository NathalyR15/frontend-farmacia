<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-logo">
        <span class="logo-icon">
          <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
            <path d="M4 8h16l-1.5 10.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5L4 8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
            <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1.8"/>
          </svg>
        </span>
        Farmacia
      </div>
      <p class="login-subtitle">Ingresa tus credenciales para continuar</p>

      <form @submit.prevent="onSubmit">
        <div class="form-group">
          <label>Usuario</label>
          <input class="form-control" v-model="usuario" required autofocus placeholder="usuario" />
        </div>
        <div class="form-group">
          <label>Contraseña</label>
          <input class="form-control" type="password" v-model="password" required placeholder="••••••••" />
        </div>

        <p v-if="error" class="login-error">{{ error }}</p>

        <button type="submit" class="btn btn-primary login-submit" :disabled="loading">
          {{ loading ? 'Ingresando...' : 'Ingresar' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../services/auth'

const usuario = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const router = useRouter()

async function onSubmit() {
  error.value = ''
  loading.value = true
  try {
    await login(usuario.value, password.value)
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.message || 'No fue posible iniciar sesión.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-page, #f4f5f7);
}
.login-card {
  width: 340px;
  background: var(--surface, #fff);
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}
.login-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 4px;
}
.logo-icon {
  display: inline-flex;
}
.login-subtitle {
  color: var(--text-muted, #6b7280);
  font-size: 13px;
  margin: 0 0 20px;
}
.login-error {
  color: var(--danger, #dc2626);
  font-size: 13px;
  margin: -4px 0 12px;
}
.login-submit {
  width: 100%;
  margin-top: 4px;
}
</style>
