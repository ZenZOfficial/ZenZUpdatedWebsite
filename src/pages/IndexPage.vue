<template>
  <q-page class="flex flex-center">
    <div class="q-pa-md col-12 q-ma-auto" style="max-width: 1200px;">
      <!-- Hero Section -->
      <section class="text-center q-mb-xl">
        <h1 class="text-h1 text-weight-bold q-mb-md gradient-text">
          Juice WRLD Music Database
        </h1>
        <p class="text-h5 text-grey-7 dark:text-grey-3 q-mb-lg max-width-800 q-mx-auto">
          Explore over {{ store.totalCount || '2,700+' }} Juice WRLD songs including unreleased tracks,
          full discography, and comprehensive music metadata. Stream, browse, and discover.
        </p>
        <div class="q-gutter-md justify-center">
          <q-btn
            label="Browse Songs"
            color="primary"
            size="lg"
            icon="right"
            to="/songs"
            class="q-ma-sm"
          />
          <q-btn
            label="View Stats"
            color="secondary"
            size="lg"
            outline
            to="/stats"
            class="q-ma-sm"
          />
        </div>
      </section>

      <!-- Stats Overview -->
      <section v-if="store.stats" class="q-mb-xl">
        <h2 class="text-h4 text-weight-bold q-mb-md">Catalog Overview</h2>
        <div class="row q-col-gutter-md q-mb-lg">
          <div class="col-12 col-sm-6 col-md-3" v-for="stat in statCards" :key="stat.label">
            <q-card class="q-pa-md bg-primary text-white shadow-4">
              <div class="text-h3 text-weight-bold">{{ stat.value }}</div>
              <div class="text-subtitle1 opacity-80">{{ stat.label }}</div>
            </q-card>
          </div>
        </div>
      </section>

      <!-- Category Distribution -->
      <section v-if="store.stats" class="q-mb-xl">
        <h2 class="text-h4 text-weight-bold q-mb-md">Songs by Category</h2>
        <div class="row q-col-gutter-md">
          <div
            class="col-12 col-sm-6 col-md-4 col-lg-3"
            v-for="(count, category) in store.stats.category_stats"
            :key="category"
          >
            <q-card class="q-pa-md" flat bordered>
              <div class="row items-center">
                <div class="col-auto">
                  <q-icon :name="categoryIcons[category] || 'music_note'" size="xl" color="primary" />
                </div>
                <div class="col">
                  <div class="text-h5 text-weight-bold">{{ formatNumber(count) }}</div>
                  <div class="text-body2 text-grey-6 dark:text-grey-4 capitalize">{{ category.replace('_', ' ') }}</div>
                </div>
              </div>
            </q-card>
          </div>
        </div>
      </section>

      <!-- Featured / Recent Songs -->
      <section>
        <div class="row q-gutter-md q-mb-md">
          <div class="col">
            <h2 class="text-h4 text-weight-bold">Featured Tracks</h2>
          </div>
          <div class="col-auto">
            <q-btn label="View All" color="primary" to="/songs" />
          </div>
        </div>

        <div v-if="store.loading" class="flex flex-center q-py-xl">
          <q-spinner color="primary" size="2rem" />
        </div>

        <div v-else-if="store.error" class="text-center q-py-xl text-negative">
          <q-icon name="error" size="xl" class="q-mb-sm" />
          <p>{{ store.error }}</p>
          <q-btn label="Retry" color="primary" @click="store.fetchSongs(1)" />
        </div>

        <div v-else class="row q-col-gutter-md">
          <div
            class="col-12 col-sm-6 col-md-4 col-lg-3"
            v-for="song in store.songs.slice(0, 8)"
            :key="song.id"
          >
            <SongCard :song="song" />
          </div>
        </div>
      </section>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useSongsStore } from '../stores/songs'
import SongCard from '../components/SongCard.vue'

const store = useSongsStore()

const statCards = computed(() => [
  { label: 'Total Songs', value: store.stats?.total_songs?.toLocaleString() || '—' },
  { label: 'Categories', value: Object.keys(store.stats?.category_stats || {}).length },
  { label: 'Eras', value: Object.keys(store.stats?.era_stats || {}).length },
  { label: 'Unreleased', value: store.stats?.category_stats?.unreleased?.toLocaleString() || '—' },
])

const categoryIcons: Record<string, string> = {
  released: 'album',
  unreleased: 'lock_open',
  unsurfaced: 'visibility_off',
  recording_session: 'mic',
}

function formatNumber(num: number): string {
  return num.toLocaleString()
}

onMounted(async () => {
  await Promise.all([
    store.fetchStats(),
    store.fetchCategories(),
    store.fetchEras(),
    store.fetchSongs(1),
  ])
})
</script>

<style scoped>
.gradient-text {
  background: linear-gradient(135deg, #1976d2 0%, #7c4dff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>