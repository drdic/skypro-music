<script setup>
import { computed } from 'vue'
import { useCatalogStore } from '~/stores/catalog.js'

definePageMeta({
  title: 'Главная',
})

const catalogStore = useCatalogStore()

const { data, pending, error } = await useAsyncData('tracks', () => catalogStore.fetchTracks())

const tracks = computed(() => data.value || [])
const isLoading = computed(() => pending.value && !tracks.value.length)
const errorMessage = computed(() => {
  if (error.value || catalogStore.error) {
    return 'Не удалось загрузить треки. Попробуйте обновить страницу.'
  }
  return ''
})
</script>

<template>
  <TrackSection title="Треки" :tracks="tracks" :loading="isLoading" :error-message="errorMessage" />
</template>
