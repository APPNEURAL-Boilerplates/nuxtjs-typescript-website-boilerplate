export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Array<{ id: string, title: string, read: boolean }>>([
    { id: 'n_1', title: 'Demo request assigned to sales', read: false },
    { id: 'n_2', title: 'Usage report generated', read: true }
  ])
  const unreadCount = computed(() => notifications.value.filter((item) => !item.read).length)

  function markAllRead() {
    notifications.value = notifications.value.map((item) => ({ ...item, read: true }))
  }

  return { notifications, unreadCount, markAllRead }
})
