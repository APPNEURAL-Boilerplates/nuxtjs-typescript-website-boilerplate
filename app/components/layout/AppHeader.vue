<template>
  <header class="sticky top-0 z-40 border-b border-[var(--brand-border)] backdrop-blur" :class="headerClass">
    <AppContainer>
      <div class="flex h-16 items-center gap-4" :class="brand.layout.headerVariant === 'centered' ? 'justify-center lg:justify-between' : 'justify-between'">
        <BrandLogo />
        <nav class="hidden items-center gap-1 lg:flex" :class="brand.layout.headerVariant === 'centered' ? 'absolute left-1/2 -translate-x-1/2' : ''">
          <div v-for="item in navigation" :key="item.to" class="group relative">
            <NuxtLink class="rounded-none px-3 py-2 text-sm font-semibold text-[var(--brand-muted)] hover:bg-[var(--brand-background)] hover:text-[var(--brand-text)]" :to="item.to">{{ item.label }}</NuxtLink>
            <MegaMenu v-if="item.children" :items="item.children" />
          </div>
        </nav>
        <div class="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <AppButton variant="ghost" to="/auth/login">Login</AppButton>
          <AppButton :to="brand.navigation.cta.to">{{ brand.navigation.cta.label }}</AppButton>
        </div>
        <button class="focus-ring rounded-none p-2 lg:hidden" aria-label="Open menu" @click="ui.toggleMobileMenu">
          <span class="block h-0.5 w-6 bg-[var(--brand-text)]" />
          <span class="mt-1.5 block h-0.5 w-6 bg-[var(--brand-text)]" />
          <span class="mt-1.5 block h-0.5 w-6 bg-[var(--brand-text)]" />
        </button>
      </div>
    </AppContainer>
    <MobileMenu />
  </header>
</template>

<script setup lang="ts">
const ui = useUiStore()
const { brand, navigation } = useBrandDNA()
const headerClass = computed(() => brand.value.layout.headerVariant === 'transparent' ? 'bg-white/75' : 'bg-[var(--brand-surface)]/95')
</script>
