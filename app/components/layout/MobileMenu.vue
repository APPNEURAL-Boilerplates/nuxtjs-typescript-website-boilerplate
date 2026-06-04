<template>
  <div v-if="ui.mobileMenuOpen" class="border-t border-slate-200 bg-white lg:hidden">
    <AppContainer>
      <nav class="space-y-2 py-4">
        <NuxtLink v-for="item in flatNavigation" :key="item.to" class="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" :to="item.to" @click="ui.closeMobileMenu">
          {{ item.label }}
        </NuxtLink>
        <div class="grid grid-cols-2 gap-2 pt-2">
          <AppButton variant="secondary" to="/auth/login" @click="ui.closeMobileMenu">Login</AppButton>
          <AppButton to="/request-demo" @click="ui.closeMobileMenu">Demo</AppButton>
        </div>
      </nav>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
import { navigation } from '~/utils/constants'

const ui = useUiStore()
const flatNavigation = computed(() => navigation.flatMap((item) => [item, ...(item.children ?? [])]))
</script>
