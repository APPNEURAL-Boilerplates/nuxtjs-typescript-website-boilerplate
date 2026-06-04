export function useTheme() {
  const ui = useUiStore()
  return { theme: computed(() => ui.theme), toggleTheme: ui.toggleTheme }
}
