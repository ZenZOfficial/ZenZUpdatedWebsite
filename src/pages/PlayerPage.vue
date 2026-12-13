<template>
  <q-page class="flex flex-center q-pa-md">
    <div class="w-full" style="max-width: 600px;">
      <q-card class="q-mb-lg" flat bordered>
        <q-card-section>
          <h2 class="text-h5 text-weight-bold q-mb-md">Now Playing</h2>

          <div v-if="!currentSong" class="text-center q-py-xl text-grey-6">
            <q-icon name="music_note" size="4rem" class="q-mb-md" />
            <p class="text-h6">No song selected</p>
            <p class="text-body2">Browse songs and click play to start listening</p>
            <q-btn label="Browse Songs" color="primary" to="/songs" class="q-mt-md" />
          </div>

          <div v-else class="space-y-4">
            <div class="flex items-center q-gutter-md">
              <div class="relative" style="width: 80px; height: 80px; flex-shrink: 0;">
                <q-img
                  :src="getCoverUrl(currentSong)"
                  class="absolute-full fit-cover rounded-borders"
                />
              </div>
              <div class="col min-width-0">
                <div class="text-h6 text-weight-bold ellipsis">{{ currentSong.name }}</div>
                <div class="text-body2 text-grey-6 dark:text-grey-4">
                  {{ currentSong.credited_artists }} • {{ currentSong.era.name }}
                </div>
                <q-chip
                  v-if="currentSong.category"
                  :color="getCategoryColor(currentSong.category)"
                  size="xs"
                  class="text-white q-mt-xs"
                >
                  {{ formatCategory(currentSong.category) }}
                </q-chip>
              </div>
            </div>

            <audio
              ref="audioRef"
              :src="audioSrc"
              @timeupdate="onTimeUpdate"
              @loadedmetadata="onLoadedMetadata"
              @ended="onEnded"
              @error="onError"
              crossorigin="anonymous"
            />

            <div class="q-gutter-sm">
              <div class="row items-center q-gutter-xs">
                <span class="text-caption text-grey-6 dark:text-grey-4 min-width-[45px]">{{ formatTime(currentTime) }}</span>
                <q-slider
                  v-model="seekPosition"
                  class="col"
                  @update:model-value="onSeek"
                  :max="duration"
                  :min="0"
                  :step="1"
                />
                <span class="text-caption text-grey-6 dark:text-grey-4 min-width-[45px] text-right">{{ formatTime(duration) }}</span>
              </div>

              <div class="row items-center justify-center q-gutter-md">
                <q-btn
                  round
                  dense
                  icon="skip_previous"
                  @click="playPrevious"
                  :disable="!hasPrevious"
                  aria-label="Previous"
                />
                <q-btn
                  v-if="!isPlaying"
                  color="primary"
                  size="xl"
                  round
                  icon="play_arrow"
                  @click="play"
                  aria-label="Play"
                />
                <q-btn
                  v-else
                  color="primary"
                  size="xl"
                  round
                  icon="pause"
                  @click="pause"
                  aria-label="Pause"
                />
                <q-btn
                  round
                  dense
                  icon="skip_next"
                  @click="playNext"
                  :disable="!hasNext"
                  aria-label="Next"
                />
              </div>

              <div class="row items-center justify-center q-gutter-md q-mt-sm">
                <q-btn
                  outline
                  dense
                  :icon="isMuted ? 'volume_off' : 'volume_up'"
                  @click="toggleMute"
                  aria-label="Mute"
                />
                <q-slider
                  v-model="volume"
                  :min="0"
                  :max="1"
                  :step="0.1"
                  class="col-6"
                  @update:model-value="setVolume"
                />
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <!-- Playlist / Queue -->
      <q-card flat bordered>
        <q-card-section>
          <div class="row items-center q-mb-md">
            <h3 class="text-h6 text-weight-bold">Up Next</h3>
            <q-space />
            <q-btn
              v-if="queue.length > 1"
              label="Shuffle"
              outline
              size="sm"
              icon="shuffle"
              @click="shuffleQueue"
            />
          </div>

          <div class="max-height-60 overflow-auto">
            <q-list dense bordered>
              <q-item
                v-for="(song, index) in queue"
                :key="song.id"
                :active="index === currentIndex"
                @click="playQueueItem(index)"
                class="cursor-pointer"
              >
                <q-item-section avatar>
                  <q-icon name="music_note" color="primary" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ song.name }}</q-item-label>
                  <q-item-label caption>{{ song.credited_artists }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-chip
                    v-if="song.category"
                    :color="getCategoryColor(song.category)"
                    size="xs"
                    class="text-white"
                  >
                    {{ formatCategory(song.category) }}
                  </q-chip>
                </q-item-section>
              </q-item>
            </q-list>

            <div v-if="queue.length === 0" class="text-center q-py-lg text-grey-6">
              <p>Queue is empty</p>
              <q-btn label="Add Songs" color="primary" to="/songs" class="q-mt-sm" />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useSongsStore } from '../stores/songs'
import { downloadUrl } from '../boot/api'
import type { Song } from '../boot/api'
import { useQuasar } from 'quasar'

const store = useSongsStore()
const $q = useQuasar()

const audioRef = ref<HTMLAudioElement | null>(null)
const currentSong = ref<Song | null>(null)
const queue = ref<Song[]>([])
const currentIndex = ref(-1)
const isPlaying = ref(false)
const isMuted = ref(false)
const volume = ref(0.8)
const currentTime = ref(0)
const duration = ref(0)
const seekPosition = ref(0)
const audioSrc = ref('')

const hasPrevious = computed(() => currentIndex.value > 0)
const hasNext = computed(() => currentIndex.value < queue.value.length - 1)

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

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function loadSong(song: Song, index: number) {
  currentSong.value = song
  currentIndex.value = index
  audioSrc.value = downloadUrl(song.path)
  isPlaying.value = true

  void nextTick(() => {
    const playPromise = audioRef.value?.play()
    if (playPromise) {
      void playPromise.catch(() => {
        isPlaying.value = false
      })
    }
  })
}

function playQueueItem(index: number) {
  const song = queue.value[index]
  if (song) {
    loadSong(song, index)
  }
}

function play() {
  void audioRef.value?.play().catch(() => {
    isPlaying.value = false
  })
  isPlaying.value = true
}

function pause() {
  audioRef.value?.pause()
  isPlaying.value = false
}

function playPrevious() {
  if (hasPrevious.value) {
    playQueueItem(currentIndex.value - 1)
  }
}

function playNext() {
  if (hasNext.value) {
    playQueueItem(currentIndex.value + 1)
  }
}

function onTimeUpdate() {
  if (audioRef.value) {
    currentTime.value = audioRef.value.currentTime
    seekPosition.value = audioRef.value.currentTime
  }
}

function onLoadedMetadata() {
  if (audioRef.value) {
    duration.value = audioRef.value.duration
  }
}

function onEnded() {
  if (hasNext.value) {
    playNext()
  } else {
    isPlaying.value = false
    currentTime.value = 0
    seekPosition.value = 0
  }
}

function onError(e: Event) {
  console.error('Audio error:', e)
  $q.notify({
    type: 'negative',
    message: 'Failed to load audio. The file may not be accessible.',
  })
  isPlaying.value = false
}

function onSeek(value: number | null) {
  if (audioRef.value && value !== null) {
    audioRef.value.currentTime = value
    currentTime.value = value
  }
}

function setVolume(value: number | null) {
  if (value !== null) {
    volume.value = value
    if (audioRef.value) {
      audioRef.value.volume = value
    }
  }
}

function toggleMute() {
  isMuted.value = !isMuted.value
  if (audioRef.value) {
    audioRef.value.muted = isMuted.value
  }
}

function shuffleQueue() {
  if (queue.value.length <= 1) return
  const currentIdx = currentIndex.value
  const current = queue.value[currentIdx]
  if (!current) return
  const rest: Song[] = queue.value.filter((_, i) => i !== currentIdx)
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = rest[i]!
    rest[i] = rest[j]!
    rest[j] = temp
  }
  // Use a helper to avoid TypeScript array literal narrowing issue
  const newQueue = [current, ...rest] as const
  queue.value = newQueue as unknown as Song[]
  currentIndex.value = 0
}

function loadInitialQueue() {
  if (store.songs.length > 0) {
    queue.value = store.songs.slice(0, 20)
    const firstSong = queue.value[0]
    if (firstSong) {
      loadSong(firstSong, 0)
    }
  }
}

onMounted(() => {
  loadInitialQueue()

  watch(() => store.songs, (newSongs) => {
    if (newSongs.length > 0 && queue.value.length === 0) {
      loadInitialQueue()
    }
  })
})

watch(volume, (v) => {
  if (audioRef.value) {
    audioRef.value.volume = v
  }
})
</script>