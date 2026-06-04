<template>
  <footer class="border-t border-slate-200 bg-white">
    <AppContainer>
      <div class="grid gap-10 py-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <NuxtLink to="/" class="flex items-center gap-3 font-bold text-slate-950">
            <span class="grid size-9 place-items-center rounded-lg bg-brand-600 text-white">N</span>
            <span>{{ companyName }}</span>
          </NuxtLink>
          <p class="mt-4 max-w-md text-sm leading-6 text-slate-600">A production-ready Nuxt foundation for SaaS, AI platforms, corporate sites, training portals, and operational dashboards.</p>
        </div>
        <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div v-for="group in footerGroups" :key="group.title">
            <h3 class="text-sm font-semibold text-slate-950">{{ group.title }}</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="link in group.links" :key="link.to">
                <NuxtLink class="text-sm text-slate-600 hover:text-brand-600" :to="link.to">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-3 border-t border-slate-200 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>© {{ new Date().getFullYear() }} {{ companyName }}. All rights reserved.</span>
        <span>Built with Nuxt, TypeScript, Tailwind CSS, and Pinia.</span>
      </div>
    </AppContainer>
  </footer>
</template>

<script setup lang="ts">
import { companyName, footerGroups } from '~/utils/constants'
</script>
