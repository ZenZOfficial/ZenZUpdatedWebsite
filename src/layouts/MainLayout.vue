<template>
  <q-layout view="hHh lpR fFf" class="bg-grey-1 dark:bg-grey-9">
    <q-header elevated class="bg-primary text-white shadow-2">
      <q-toolbar>
        <q-toolbar-title>
          <router-link to="/" class="text-white font-bold text-lg no-underline">
            🎵 Juice WRLD API
          </router-link>
        </q-toolbar-title>

        <q-space />

        <q-btn flat label="Home" to="/" class="text-white" />
        <q-btn flat label="Songs" to="/songs" class="text-white" />
        <q-btn flat label="Stats" to="/stats" class="text-white" />
        <q-btn flat label="Player" to="/player" class="text-white" />
        <q-btn flat label="About" to="/about" class="text-white" />

        <q-btn
          flat
          round
          dense
          icon="dark_mode"
          @click="toggleDarkMode"
          class="text-white"
          aria-label="Toggle dark mode"
        />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer class="bg-grey-2 dark:bg-grey-8 text-center text-caption text-grey-6 dark:text-grey-4 px-4 py-2">
      <span>Data from </span>
      <a href="https://juicewrldapi.com" target="_blank" rel="noopener" class="text-primary">juicewrldapi.com</a>
      <span> | Built with Quasar & deployed on Cloudflare Pages</span>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar'

const $q = useQuasar()

function toggleDarkMode() {
  $q.dark.set(!$q.dark.isActive)
}
</script>