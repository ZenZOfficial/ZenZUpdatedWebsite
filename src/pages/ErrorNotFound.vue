<template>
  <q-page class="flex flex-center q-pa-md">
    <div class="text-center">
      <div class="text-h1 text-weight-bold gradient-text" style="font-size: 8rem;">404</div>
      <div class="text-h4 q-mb-md text-grey-7 dark:text-grey-3">Page Not Found</div>
      <div class="text-body1 text-grey-6 dark:text-grey-4 q-mb-lg max-width-400 q-mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </div>
      <q-btn
        color="primary"
        label="Go Home"
        icon="home"
        to="/"
        class="q-mt-md"
      />
    </div>
  </q-page>
</template>

<style scoped>
.gradient-text {
  background: linear-gradient(135deg, #1976d2 0%, #7c4dff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>