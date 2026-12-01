<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '~/stores/auth.js'

definePageMeta({
  authPage: true,
  title: 'Вход',
})

const router = useRouter()
const authStore = useAuthStore()

const errorMessage = ref('')

const loading = computed(() => authStore.loading)

onMounted(() => {
  authStore.init()
})

async function handleSubmit(payload) {
  errorMessage.value = ''

  const email = String(payload.email || '').trim()
  const password = String(payload.password || '')

  if (!email || !password) {
    errorMessage.value = 'Заполните почту и пароль'
    return
  }

  const success = await authStore.login(email, password)

  if (!success) {
    errorMessage.value = authStore.error || 'Не удалось войти. Проверьте почту и пароль'
    return
  }

  await router.push('/')
}
</script>

<template>
  <AuthForm mode="login" :loading="loading" :error-message="errorMessage" @submit="handleSubmit" />
</template>
