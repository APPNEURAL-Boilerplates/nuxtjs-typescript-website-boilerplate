export function useToast() {
  const ui = useUiStore()
  return { toast: ui.toast }
}
