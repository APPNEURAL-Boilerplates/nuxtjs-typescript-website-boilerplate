<template>
  <div v-if="ui.mobileMenuOpen" class="border-t border-[var(--brand-border)] bg-[var(--brand-surface)] lg:hidden">
    <AppContainer>
      <nav class="space-y-2 py-4">
        <NuxtLink v-for="item in flatNavigation" :key="item.to" class="block rounded-none px-3 py-2 text-sm font-semibold text-[var(--brand-muted)] hover:bg-[var(--brand-background)] hover:text-[var(--brand-text)]" :to="item.to" @click="ui.closeMobileMenu">
          {{ item.label }}
        </NuxtLink>
        <div class="grid grid-cols-2 gap-2 pt-2">
          <AppButton variant="secondary" to="/auth/login" @click="ui.closeMobileMenu">Login</AppButton>
          <AppButton :to="brand.navigation.cta.to" @click="ui.closeMobileMenu">{{ brand.navigation.cta.label }}</AppButton>
        </div>
      </nav>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
const ui = useUiStore()
const { brand, navigation } = useBrandDNA()
const flatNavigation = computed(() => navigation.value.flatMap((item) => [item, ...(item.children ?? [])]))
</script>
