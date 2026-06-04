<template>
  <div class="min-h-screen bg-slate-50">
    <AppHeader />
    <div class="flex">
      <DashboardSidebar />
      <main class="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>
