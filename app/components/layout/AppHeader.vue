<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
    <AppContainer>
      <div class="flex h-16 items-center justify-between gap-4">
        <NuxtLink to="/" class="flex items-center gap-3 font-bold text-slate-950">
          <span class="grid size-9 place-items-center rounded-lg bg-brand-600 text-white">N</span>
          <span>{{ companyName }}</span>
        </NuxtLink>
        <nav class="hidden items-center gap-1 lg:flex">
          <div v-for="item in navigation" :key="item.to" class="group relative">
            <NuxtLink class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950" :to="item.to">{{ item.label }}</NuxtLink>
            <div v-if="item.children" class="invisible absolute left-0 top-full w-[34rem] pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
              <div class="grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-white p-3 shadow-enterprise">
                <NuxtLink v-for="child in item.children" :key="child.to" :to="child.to" class="rounded-lg p-3 hover:bg-slate-50">
                  <span class="text-sm font-semibold text-slate-950">{{ child.label }}</span>
                  <span v-if="child.description" class="mt-1 block text-xs leading-5 text-slate-500">{{ child.description }}</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </nav>
        <div class="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <AppButton variant="ghost" to="/auth/login">Login</AppButton>
          <AppButton to="/request-demo">Request demo</AppButton>
        </div>
        <button class="focus-ring rounded-lg p-2 lg:hidden" aria-label="Open menu" @click="ui.toggleMobileMenu">
          <span class="block h-0.5 w-6 bg-slate-900" />
          <span class="mt-1.5 block h-0.5 w-6 bg-slate-900" />
          <span class="mt-1.5 block h-0.5 w-6 bg-slate-900" />
        </button>
      </div>
    </AppContainer>
    <MobileMenu />
  </header>
</template>

<script setup lang="ts">
import { companyName, navigation } from '~/utils/constants'

const ui = useUiStore()
</script>
