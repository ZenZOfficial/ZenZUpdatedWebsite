<template>
  <q-page class="q-pa-md">
    <div class="q-ma-auto" style="max-width: 1400px;">
      <!-- Header -->
      <div class="row items-center q-mb-lg q-gutter-sm">
        <div class="col">
          <h1 class="text-h3 text-weight-bold q-mb-none">Browse Songs</h1>
          <p class="text-body1 text-grey-6 dark:text-grey-4 q-mt-xs">
            {{ store.totalCount?.toLocaleString() || '0' }} tracks across {{ store.categories.length }} categories and {{ store.eras.length }} eras
          </p>
        </div>
        <div class="col-auto">
          <q-btn
            v-if="store.selectedCategory || store.selectedEra || store.searchQuery"
            label="Clear Filters"
            outline
            color="primary"
            @click="store.clearFilters"
          />
        </div>
      </div>

      <!-- Filters -->
      <q-card class="q-mb-lg" flat bordered>
        <q-card-section class="q-pa-md">
          <div class="row q-col-gutter-md q-row-gutter-sm items-end">
            <div class="col-12 col-md-4">
              <q-select
                v-model="store.selectedCategory"
                :options="categoryOptions"
                label="Category"
                emit-value
                map-options
                option-value="value"
                option-label="label"
                dense
                outlined
                @update:model-value="val => store.setCategory(val)"
              />
            </div>
            <div class="col-12 col-md-4">
              <q-select
                v-model="store.selectedEra"
                :options="eraOptions"
                label="Era"
                emit-value
                map-options
                option-value="value"
                option-label="label"
                dense
                outlined
                @update:model-value="val => store.setEra(val)"
              />
            </div>
            <div class="col-12 col-md-4">
              <q-input
                v-model="store.searchQuery"
                label="Search"
                placeholder="Search songs..."
                dense
                outlined
                debounce="300"
                @update:model-value="val => store.setSearch(String(val ?? ''))"
              >
                <template #append>
                  <q-icon name="search" class="text-grey-5" />
                </template>
              </q-input>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <!-- Results -->
      <div v-if="store.loading && store.songs.length === 0" class="flex flex-center q-py-xl">
        <q-spinner color="primary" size="3rem" />
      </div>

      <div v-else-if="store.error" class="text-center q-py-xl text-negative">
        <q-icon name="error_outline" size="xl" class="q-mb-sm" />
        <p class="text-h6">{{ store.error }}</p>
        <q-btn label="Retry" color="primary" @click="store.fetchSongs(1)" />
      </div>

      <div v-else-if="store.songs.length === 0" class="text-center q-py-xl">
        <q-icon name="music_off" size="xl" class="text-grey-4 q-mb-sm" />
        <p class="text-h6">No songs found</p>
        <p class="text-grey-6">Try adjusting your filters or search query</p>
      </div>

      <div v-else>
        <div class="row q-col-gutter-md q-row-gutter-md q-mb-lg">
          <div
            class="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2"
            v-for="song in store.songs"
            :key="song.id"
          >
            <SongCard :song="song" />
          </div>
        </div>

        <!-- Load More / Pagination -->
        <div class="flex flex-center q-gutter-md">
          <q-btn
            v-if="store.currentPage < store.totalPages"
            label="Load More"
            color="primary"
            icon-right="keyboard_arrow_down"
            @click="store.loadMore"
            :loading="store.loading"
            :disable="store.loading"
          />
          <div v-else class="text-center text-grey-6 q-pa-md">
            End of results ({{ store.totalCount?.toLocaleString() }} total)
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useSongsStore } from '../stores/songs'
import SongCard from '../components/SongCard.vue'

const store = useSongsStore()

const categoryOptions = computed(() =>
  store.categories.map(c => ({ label: c.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()), value: c }))
)

const eraOptions = computed(() =>
  store.eras.map(e => ({ label: e.name, value: e.name }))
)

onMounted(async () => {
  await Promise.all([
    store.fetchCategories(),
    store.fetchEras(),
    store.fetchSongs(1),
  ])
})
</script>