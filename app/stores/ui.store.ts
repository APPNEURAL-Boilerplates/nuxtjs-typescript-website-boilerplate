export const useUiStore = defineStore('ui', () => {
  const mobileMenuOpen = ref(false)
  const theme = ref<'light' | 'dark'>('light')
  const toasts = ref<Array<{ id: string, message: string }>>([])

  function toggleMobileMenu() {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  function closeMobileMenu() {
    mobileMenuOpen.value = false
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  function toast(message: string) {
    const id = crypto.randomUUID()
    toasts.value.push({ id, message })
    setTimeout(() => {
      toasts.value = toasts.value.filter((item) => item.id !== id)
    }, 3500)
  }

  return { mobileMenuOpen, theme, toasts, toggleMobileMenu, closeMobileMenu, toggleTheme, toast }
})
