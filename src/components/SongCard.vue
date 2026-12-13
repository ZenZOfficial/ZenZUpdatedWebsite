<template>
  <q-card class="song-card bg-white dark:bg-grey-8" flat bordered>
    <q-card-section class="q-pa-sm">
      <div class="relative aspect-square overflow-hidden rounded-borders">
        <q-img
          :src="getCoverUrl(song)"
          class="absolute-full fit-cover"
          loading="lazy"
        />
        <div class="absolute-full bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
          <q-btn
            size="sm"
            color="primary"
            icon="play_arrow"
            class="w-full"
            @click="playSong(song)"
          />
        </div>
      </div>
    </q-card-section>

    <q-card-section class="q-pa-sm">
      <div class="text-weight-bold text-body1 ellipsis" @click="goToSong(song)">
        {{ song.name }}
      </div>
      <div class="row q-gutter-xs q-mt-xs">
        <q-chip
          size="xs"
          :color="getCategoryColor(song.category)"
          class="text-white"
        >
          {{ formatCategory(song.category) }}
        </q-chip>
        <q-chip size="xs" color="secondary" class="text-white">
          {{ song.era.name }}
        </q-chip>
      </div>
      <div class="text-caption text-grey-6 dark:text-grey-4 q-mt-xs">
        {{ song.length }} • {{ song.credited_artists }}
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { downloadUrl } from '../boot/api'
import type { Song } from '../boot/api'

interface Props {
  song: Song
}

const props = defineProps<Props>()
const { song } = props

function getCoverUrl(song: Song): string {
  const basePath = song.path.replace(/\.[^.]+$/, '')
  return `https://juicewrldapi.com/juicewrld/files/preview/?path=${encodeURIComponent(basePath + '.jpg')}`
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

function formatCategory(category: string): string {
  return category.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())
}

function playSong(song: Song) {
  const url = downloadUrl(song.path)
  window.open(url, '_blank')
}

function goToSong(song: Song) {
  playSong(song)
}
</script>

<style scoped>
.song-card {
  transition: transform 0.2s, box-shadow 0.2s;
}
.song-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}
</style>