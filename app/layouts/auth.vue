<template>
  <div class="grid min-h-screen bg-slate-50 lg:grid-cols-2">
    <div class="enterprise-gradient hidden p-10 text-white lg:flex lg:flex-col lg:justify-between">
      <NuxtLink to="/" class="flex items-center gap-3 font-bold">
        <span class="grid size-9 place-items-center rounded-none bg-white text-brand-600">N</span>
        <span>Neural Enterprise</span>
      </NuxtLink>
      <div>
        <h1 class="text-4xl font-bold">Secure access for modern enterprise teams.</h1>
        <p class="mt-4 text-slate-300">Auth pages are ready for SSO, password recovery, and onboarding flows.</p>
      </div>
    </div>
    <main class="grid place-items-center p-6">
      <div class="w-full max-w-md rounded-none bg-white p-6 shadow-sm">
        <slot />
      </div>
    </main>
  </div>
</template>
