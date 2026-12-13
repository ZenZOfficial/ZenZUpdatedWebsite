<template>
  <q-page class="q-pa-md">
    <div class="q-ma-auto" style="max-width: 800px;">
      <h1 class="text-h3 text-weight-bold q-mb-lg">About Juice WRLD API</h1>

      <q-card class="q-mb-lg" flat bordered>
        <q-card-section>
          <h2 class="text-h5 q-mb-md">Project Overview</h2>
          <p class="text-body1 q-mb-md">
            The Juice WRLD API is a comprehensive music database and file browser dedicated to preserving
            and cataloging the complete discography of Juice WRLD (Jarad Anthony Higgins), including
            released albums, unreleased tracks, singles, features, and detailed metadata.
          </p>
          <p class="text-body1 q-mb-md">
            This frontend is a community-built interface that connects to the official Juice WRLD API
            to provide a modern, responsive browsing experience with streaming capabilities.
          </p>
        </q-card-section>
      </q-card>

      <q-card class="q-mb-lg" flat bordered>
        <q-card-section>
          <h2 class="text-h5 q-mb-md">Features</h2>
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6" v-for="feature in features" :key="feature.title">
              <q-item>
                <q-item-section avatar>
                  <q-icon :name="feature.icon" color="primary" size="xl" />
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-bold">{{ feature.title }}</q-item-label>
                  <q-item-label caption>{{ feature.description }}</q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <q-card class="q-mb-lg" flat bordered>
        <q-card-section>
          <h2 class="text-h5 q-mb-md">Data Coverage</h2>
          <div v-if="store.stats" class="row q-col-gutter-md q-mb-md">
            <div class="col-12 col-sm-6 col-md-3" v-for="stat in coverageStats" :key="stat.label">
              <q-card class="q-pa-md text-center" flat bordered>
                <div class="text-h3 text-weight-bold text-primary">{{ stat.value }}</div>
                <div class="text-body2 text-grey-6 dark:text-grey-4">{{ stat.label }}</div>
              </q-card>
            </div>
          </div>
          <p v-else class="text-grey-6">Loading stats...</p>
        </q-card-section>
      </q-card>

      <q-card class="q-mb-lg" flat bordered>
        <q-card-section>
          <h2 class="text-h5 q-mb-md">Technical Details</h2>
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <h4 class="text-weight-bold q-mb-sm">Frontend</h4>
              <ul class="q-pl-md q-mb-lg">
                <li>Vue 3 + TypeScript</li>
                <li>Quasar Framework v2</li>
                <li>Pinia for state management</li>
                <li>Vue Router for navigation</li>
              </ul>
            </div>
            <div class="col-12 col-md-6">
              <h4 class="text-weight-bold q-mb-sm">Deployment</h4>
              <ul class="q-pl-md q-mb-lg">
                <li>Cloudflare Pages</li>
                <li>Static export (SSG)</li>
                <li>Edge caching worldwide</li>
              </ul>
            </div>
            <div class="col-12 col-md-6">
              <h4 class="text-weight-bold q-mb-sm">API</h4>
              <ul class="q-pl-md q-mb-lg">
                <li>RESTful JSON API</li>
                <li>CORS enabled</li>
                <li>Rate limited</li>
              </ul>
            </div>
            <div class="col-12 col-md-6">
              <h4 class="text-weight-bold q-mb-sm">Data Source</h4>
              <ul class="q-pl-md q-mb-lg">
                <li><a href="https://juicewrldapi.com" target="_blank" rel="noopener" class="text-primary">juicewrldapi.com</a></li>
                <li>Community maintained</li>
                <li>Open data</li>
              </ul>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <q-card class="q-mb-lg" flat bordered>
        <q-card-section>
          <h2 class="text-h5 q-mb-md">Links</h2>
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6" v-for="link in links" :key="link.label">
              <q-btn
                :label="link.label"
                :icon="link.icon"
                :href="link.url"
                target="_blank"
                rel="noopener"
                outline
                color="primary"
                class="w-full"
              />
            </div>
          </div>
        </q-card-section>
      </q-card>

      <div class="text-center text-caption text-grey-6 q-mt-xl">
        <p>This is an unofficial fan project. Not affiliated with Juice WRLD's estate or label.</p>
        <p>Data sourced from <a href="https://juicewrldapi.com" target="_blank" rel="noopener" class="text-primary">juicewrldapi.com</a></p>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useSongsStore } from '../stores/songs'

const store = useSongsStore()

const features = [
  {
    title: 'Browse 2,700+ Songs',
    description: 'Complete discography with unreleased tracks',
    icon: 'library_music',
  },
  {
    title: 'Advanced Filtering',
    description: 'Filter by category, era, and search',
    icon: 'filter_list',
  },
  {
    title: 'Web Audio Player',
    description: 'Stream songs directly in browser',
    icon: 'play_circle',
  },
  {
    title: 'Detailed Metadata',
    description: 'Producers, engineers, recording dates, lyrics',
    icon: 'info',
  },
  {
    title: 'Dark/Light Mode',
    description: 'System preference or manual toggle',
    icon: 'dark_mode',
  },
  {
    title: 'Responsive Design',
    description: 'Works on mobile, tablet, and desktop',
    icon: 'devices',
  },
]

const coverageStats = computed(() => [
  { label: 'Total Songs', value: store.stats?.total_songs?.toLocaleString() || '—' },
  { label: 'Released', value: store.stats?.category_stats?.released?.toLocaleString() || '—' },
  { label: 'Unreleased', value: store.stats?.category_stats?.unreleased?.toLocaleString() || '—' },
  { label: 'Eras', value: Object.keys(store.stats?.era_stats || {}).length },
])

const links = [
  { label: 'Official API', icon: 'api', url: 'https://juicewrldapi.com' },
  { label: 'API Documentation', icon: 'description', url: 'https://juicewrldapi.com/api-docs' },
  { label: 'GitHub Repository', icon: 'code', url: 'https://github.com/yourusername/juicewrld-cloudflare' },
  { label: 'Report Issues', icon: 'bug_report', url: 'https://github.com/yourusername/juicewrld-cloudflare/issues' },
]

onMounted(async () => {
  await store.fetchStats()
})
</script>