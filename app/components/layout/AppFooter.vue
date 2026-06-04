<template>
  <footer class="border-t border-[var(--brand-border)] bg-[var(--brand-surface)]">
    <AppContainer>
      <div class="grid gap-10 py-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <BrandLogo />
          <p class="mt-4 max-w-md text-sm leading-6 text-[var(--brand-muted)]">{{ brand.identity.description }}</p>
        </div>
        <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div v-for="group in footer" :key="group.title">
            <h3 class="text-sm font-semibold text-[var(--brand-text)]">{{ group.title }}</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="link in group.links" :key="link.to">
                <NuxtLink class="text-sm text-[var(--brand-muted)] hover:text-[var(--brand-primary)]" :to="link.to">{{ link.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-3 border-t border-[var(--brand-border)] py-6 text-sm text-[var(--brand-muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>© {{ new Date().getFullYear() }} {{ brand.identity.name }}. All rights reserved.</span>
        <span>Built with Nuxt, TypeScript, Tailwind CSS, and Pinia.</span>
      </div>
    </AppContainer>
  </footer>
</template>

<script setup lang="ts">
const { brand, footer } = useBrandDNA()
</script>
