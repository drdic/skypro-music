import { defineStore } from 'pinia'
import { SORT_OPTIONS, filterTracks } from '~/utils/tracks.js'

export const useFiltersStore = defineStore('filters', {
  state: () => ({
    searchQuery: '',
    authors: [],
    years: [],
    genres: [],
    sort: SORT_OPTIONS[0],
  }),

  actions: {
    setSearchQuery(value) {
      this.searchQuery = String(value || '')
    },

    reset() {
      this.searchQuery = ''
      this.authors = []
      this.years = []
      this.genres = []
      this.sort = SORT_OPTIONS[0]
    },

    apply(tracks) {
      return filterTracks(tracks, {
        searchQuery: this.searchQuery,
        authors: this.authors,
        years: this.years,
        genres: this.genres,
        sort: this.sort,
      })
    },
  },
})
