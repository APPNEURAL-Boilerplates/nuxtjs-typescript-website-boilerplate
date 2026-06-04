<template><PageScaffold :title="post?.title || titleCase(String(route.params.slug))" :description="post?.excerpt || 'Blog article detail page.'" /></template>
<script setup lang="ts">import { blogPosts } from '~/utils/constants'; import { titleCase } from '~/utils/formatters'; const route = useRoute(); const post = computed(() => blogPosts.find((item) => item.slug === route.params.slug)); useSeo(post.value?.title || 'Blog Post', post.value?.excerpt || 'Blog post.')
</script>
