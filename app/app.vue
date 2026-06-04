<template>
  <NuxtLoadingIndicator color="#2563eb" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <AppToast />
</template>

<script setup lang="ts">
const config = useRuntimeConfig()

useHead({
  titleTemplate: (title) => title ? `${title} | ${config.public.appName}` : String(config.public.appName)
})

</script>
