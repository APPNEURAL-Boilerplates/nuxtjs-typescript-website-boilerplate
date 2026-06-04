<template>
  <main>
    <AppSection tone="dark">
      <AppBreadcrumb :items="[{ label: title, to: route.path }]" />
      <div class="mt-8 max-w-3xl">
        <AppBadge>{{ eyebrow }}</AppBadge>
        <h1 class="mt-5 text-4xl font-bold tracking-normal text-white sm:text-5xl">{{ title }}</h1>
        <p class="mt-5 text-lg leading-8 text-slate-300">{{ description }}</p>
      </div>
    </AppSection>
    <AppSection>
      <div class="grid gap-5 md:grid-cols-3">
        <AppCard v-for="item in sections" :key="item.title">
          <h2 class="text-lg font-semibold text-slate-950">{{ item.title }}</h2>
          <p class="mt-3 text-sm leading-6 text-slate-600">{{ item.description }}</p>
        </AppCard>
      </div>
    </AppSection>
    <slot />
    <CTASection />
  </main>
</template>

<script setup lang="ts">
const route = useRoute()

withDefaults(defineProps<{
  title: string
  description: string
  eyebrow?: string
  sections?: Array<{ title: string, description: string }>
}>(), {
  eyebrow: 'Enterprise page',
  sections: () => [
    { title: 'Strategy', description: 'Position this page around a clear buyer need, product capability, or business outcome.' },
    { title: 'Proof', description: 'Add customer stories, metrics, compliance details, or operational evidence.' },
    { title: 'Conversion', description: 'Guide visitors toward demos, trials, sales conversations, documentation, or support.' }
  ]
})
</script>
