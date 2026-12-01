<script setup>
import { useAuthStore } from '~/stores/auth.js'
import { useCatalogStore } from '~/stores/catalog.js'
import { useNotifications } from '~/composables/useNotifications.js'

const route = useRoute()
const authStore = useAuthStore()
const catalogStore = useCatalogStore()
const { notify } = useNotifications()

const isAuthPage = computed(() => route.meta.authPage === true)

const pageTitle = computed(() => {
  const title = route.meta.title
  return title ? `${title} | Skypro.Music` : 'Skypro.Music'
})

const pageDescription = computed(() =>
  isAuthPage.value ? 'Вход и регистрация в Skypro.Music' : 'Слушайте музыку онлайн в Skypro.Music',
)

useHead(() => ({
  title: pageTitle.value,
  htmlAttrs: { lang: 'ru' },
  meta: [
    { name: 'description', content: pageDescription.value },
    { property: 'og:site_name', content: 'Skypro Music' },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: pageTitle.value },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: pageTitle.value },
  ],
}))

onMounted(async () => {
  authStore.init()

  if (!authStore.isAuthorized) return

  await catalogStore.fetchFavorites()

  if (catalogStore.error) {
    notify('Не удалось загрузить избранные треки')
  }
})
</script>

<template>
  <div class="app">
    <NuxtRouteAnnouncer />
    <div class="wrapper">
      <div class="container">
        <main v-if="!isAuthPage" class="main">
          <Navbar />
          <div class="main__centerblock">
            <NuxtPage />
          </div>
          <MainSidebar />
        </main>
        <div v-else class="containerEnter">
          <NuxtPage />
        </div>
        <PlayerBar v-show="!isAuthPage" />
        <footer v-if="!isAuthPage" class="footer"></footer>
      </div>
    </div>
    <AppNotification />
  </div>
</template>

<style scoped>
.wrapper {
  width: 100%;
  min-height: 100vh;
  background-color: var(--color-bg-page);
}

.container {
  max-width: 1920px;
  min-height: 100vh;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  background-color: var(--color-bg);
}

.main {
  flex: 1 1 auto;
  display: flex;
  flex-wrap: nowrap;
}

.main__centerblock {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 20px 40px 100px 111px;
}

.containerEnter {
  width: 100%;
  max-width: 100%;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: rgba(0, 0, 0, 0.85);
}

.footer {
  display: none;
}

@media screen and (max-width: 1200px) {
  .main__centerblock {
    padding: 20px 30px 100px;
  }
}

@media screen and (max-width: 900px) {
  .container {
    padding-bottom: 120px;
  }

  .main {
    flex-wrap: wrap;
  }

  .main__centerblock {
    padding: 20px 15px 30px;
    flex-basis: 100%;
  }
}
</style>
