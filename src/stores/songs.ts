import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { songsApi, type Song, type StatsResponse } from '../boot/api'

export const useSongsStore = defineStore('songs', () => {
  const songs = ref<Song[]>([])
  const stats = ref<StatsResponse | null>(null)
  const categories = ref<string[]>([])
  const eras = ref<{ id: number; name: string; description: string; time_frame: string; play_count: number }[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const currentPage = ref(1)
  const totalPages = ref(1)
  const totalCount = ref(0)
  const selectedCategory = ref('')
  const selectedEra = ref('')
  const searchQuery = ref('')

  const filteredSongs = computed(() => songs.value)

  async function fetchStats(): Promise<void> {
    try {
      const data = await songsApi.getStats()
      stats.value = data
    } catch (e) {
      error.value = 'Failed to load stats'
      console.error(e)
    }
  }

  async function fetchCategories(): Promise<void> {
    try {
      categories.value = await songsApi.getCategories()
    } catch (e) {
      console.error('Failed to load categories', e)
    }
  }

  async function fetchEras(): Promise<void> {
    try {
      eras.value = await songsApi.getEras()
    } catch (e) {
      console.error('Failed to load eras', e)
    }
  }

  async function fetchSongs(page = 1, append = false): Promise<void> {
    loading.value = true
    error.value = null
    try {
      const params: Record<string, string | number> = { page, page_size: 24 }
      if (selectedCategory.value) params.category = selectedCategory.value
      if (selectedEra.value) params.era = selectedEra.value
      if (searchQuery.value) params.search = searchQuery.value

      const data = await songsApi.getSongs(params)
      if (append) {
        songs.value.push(...data.results)
      } else {
        songs.value = data.results
      }
      totalCount.value = data.count
      totalPages.value = Math.ceil(data.count / 24)
      currentPage.value = page
    } catch (e) {
      error.value = 'Failed to load songs'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  async function loadMore(): Promise<void> {
    if (currentPage.value < totalPages.value && !loading.value) {
      await fetchSongs(currentPage.value + 1, true)
    }
  }

  function setCategory(category: string): void {
    selectedCategory.value = category
    void fetchSongs(1)
  }

  function setEra(era: string): void {
    selectedEra.value = era
    void fetchSongs(1)
  }

  function setSearch(query: string): void {
    searchQuery.value = query
    void fetchSongs(1)
  }

  function clearFilters(): void {
    selectedCategory.value = ''
    selectedEra.value = ''
    searchQuery.value = ''
    void fetchSongs(1)
  }

  return {
    songs,
    stats,
    categories,
    eras,
    loading,
    error,
    currentPage,
    totalPages,
    totalCount,
    selectedCategory,
    selectedEra,
    searchQuery,
    filteredSongs,
    fetchStats,
    fetchCategories,
    fetchEras,
    fetchSongs,
    loadMore,
    setCategory,
    setEra,
    setSearch,
    clearFilters,
  }
})