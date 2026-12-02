<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '~/stores/auth.js'

definePageMeta({
  authPage: true,
  title: 'Регистрация',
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
  const confirmPassword = String(payload.confirmPassword || '')
  const username = String(payload.username || '').trim() || email

  if (!email || !password || !confirmPassword || !username) {
    errorMessage.value = 'Заполните все поля'
    return
  }

  if (password !== confirmPassword) {
    errorMessage.value = 'Пароли не совпадают'
    return
  }

  const success = await authStore.signup(email, password, username)

  if (!success) {
    errorMessage.value = authStore.error || 'Не удалось зарегистрироваться'
    return
  }

  await router.push('/login')
}
</script>

<template>
  <AuthForm mode="signup" :loading="loading" :error-message="errorMessage" @submit="handleSubmit" />
</template>
