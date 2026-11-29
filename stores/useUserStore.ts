import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { isStaffRole } from '~/types/user'
import type { User, UserRole } from '~/types/user'

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)

  // 与后端 requireStaff 共用 isStaffRole，避免前端把财务挡在外面、后端却放行的口径分裂
  const isStaff = computed(() => isStaffRole(user.value?.role))
  const role = computed<UserRole | null>(() => user.value?.role ?? null)

  function setUser(u: User) {
    user.value = u
  }

  function logout() {
    user.value = null
  }

  return { user, role, isStaff, setUser, logout }
})
