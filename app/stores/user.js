import { defineStore } from 'pinia'
import { readUser, saveUser, clearUser } from '~/utils/storage.js'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
  }),

  getters: {
    isAuthorized: (state) => Boolean(state.user),
    userName: (state) => state.user?.username || state.user?.email || '',
  },

  actions: {
    restore() {
      this.user = readUser()
    },

    save(user) {
      this.user = user || null
      saveUser(this.user)
    },

    clear() {
      this.user = null
      clearUser()
    },
  },
})
