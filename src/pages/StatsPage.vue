<template>
  <q-page class="q-pa-md">
    <div class="q-ma-auto" style="max-width: 1000px;">
      <h1 class="text-h3 text-weight-bold q-mb-lg">Catalog Statistics</h1>

      <div v-if="store.loading && !store.stats" class="flex flex-center q-py-xl">
        <q-spinner color="primary" size="3rem" />
      </div>

      <div v-else-if="store.error" class="text-center q-py-xl text-negative">
        <q-icon name="error_outline" size="xl" class="q-mb-sm" />
        <p class="text-h6">{{ store.error }}</p>
        <q-btn label="Retry" color="primary" @click="store.fetchStats" />
      </div>

      <div v-else>
        <!-- Total Stats Cards -->
        <div class="row q-col-gutter-md q-mb-xl">
          <div class="col-12 col-sm-6 col-md-3" v-for="stat in mainStats" :key="stat.label">
            <q-card class="q-pa-md bg-primary text-white shadow-4">
              <div class="text-h2 text-weight-bold">{{ stat.value }}</div>
              <div class="text-subtitle1 opacity-80">{{ stat.label }}</div>
            </q-card>
          </div>
        </div>

        <!-- Category Distribution Chart -->
        <q-card class="q-mb-lg" flat bordered>
          <q-card-section>
            <div class="text-h6 q-mb-md">Songs by Category</div>
            <div class="q-gutter-sm">
              <div
                class="row items-center q-mb-sm"
                v-for="entry in sortedCategories"
                :key="entry[0]"
              >
                <div class="col-3 text-right q-pr-sm">
                  <span class="text-weight-medium">{{ formatNumber(entry[1]) }}</span>
                </div>
                <div class="col-2">
                  <q-chip
                    :color="getCategoryColor(entry[0])"
                    class="text-white text-capitalize"
                    size="sm"
                  >
                    {{ formatCategory(entry[0]) }}
                  </q-chip>
                </div>
                <div class="col-7">
                  <div class="relative" style="height: 8px;">
                    <div
                      class="absolute h-full rounded-borders"
                      :style="{
                        width: `${(entry[1] / maxCategoryCount) * 100}%`,
                        backgroundColor: getCategoryColor(entry[0])
                      }"
                    />
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Era Distribution -->
        <q-card class="q-mb-lg" flat bordered>
          <q-card-section>
            <div class="text-h6 q-mb-md">Songs by Era</div>
            <div class="row q-col-gutter-md q-row-gutter-sm">
              <div
                class="col-12 col-sm-6 col-md-4 col-lg-3"
                v-for="entry in sortedEras"
                :key="entry[0]"
              >
                <q-card class="q-pa-sm" flat bordered>
                  <div class="text-h6 text-weight-bold text-center">{{ formatNumber(entry[1]) }}</div>
                  <div class="text-caption text-center text-grey-6 dark:text-grey-4">{{ entry[0] }}</div>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Raw Data Tables (collapsible) -->
        <q-expansion-item
          v-for="table in [
            { title: 'Category Stats', data: store.stats?.category_stats || {} },
            { title: 'Era Stats', data: store.stats?.era_stats || {} }
          ]"
          :key="table.title"
          :label="table.title"
          icon="table_chart"
          expand-separator
        >
          <q-table
            :rows="Object.entries(table.data).map(([key, value]) => ({ key, value: value as number }))"
            :columns="[
              { name: 'key', label: 'Name', field: 'key', align: 'left' },
              { name: 'value', label: 'Count', field: 'value', align: 'right' }
            ]"
            flat
            bordered
            separator="cell"
            :pagination="pagination"
          />
        </q-expansion-item>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, computed, ref } from 'vue'
import { useSongsStore } from '../stores/songs'

const store = useSongsStore()

const mainStats = computed(() => [
  { label: 'Total Songs', value: store.stats?.total_songs?.toLocaleString() || '—' },
  { label: 'Categories', value: Object.keys(store.stats?.category_stats || {}).length },
  { label: 'Eras', value: Object.keys(store.stats?.era_stats || {}).length },
  { label: 'Unreleased', value: store.stats?.category_stats?.unreleased?.toLocaleString() || '—' },
])

const sortedCategories = computed(() =>
  Object.entries(store.stats?.category_stats || {})
    .sort(([, a], [, b]) => b - a)
)

const sortedEras = computed(() =>
  Object.entries(store.stats?.era_stats || {})
    .sort(([, a], [, b]) => b - a)
)

const maxCategoryCount = computed(() =>
  Math.max(...Object.values(store.stats?.category_stats || {}), 1)
)

const pagination = ref({
  rowsPerPage: 10,
})

function formatNumber(num: number): string {
  return num.toLocaleString()
}

function formatCategory(category: string): string {
  return category.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())
}

function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    released: 'green',
    unreleased: 'orange',
    unsurfaced: 'grey-7',
    recording_session: 'purple',
  }
  return colors[category] || 'primary'
}

onMounted(async () => {
  await store.fetchStats()
})
</script>