import type { User } from '~/types/user'

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([])
  const currentUser = computed(() => users.value[0] ?? null)

  function setUsers(nextUsers: User[]) {
    users.value = nextUsers
  }

  return { users, currentUser, setUsers }
})
