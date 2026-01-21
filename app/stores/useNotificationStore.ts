// ~/stores/useNotificationStore.ts
import { defineStore } from 'pinia'
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'
import { useAuthStore } from '~/stores/useAuthStore'

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    notifications: [] as any[],
    loading: false,
    ownerUserId: null as string | null,
  }),

  getters: {
    unreadCount: (state) =>
      state.notifications.filter(n => !n.read_at).length,
  },

  actions: {
    async fetchNotifications() {
      const authStore = useAuthStore()
      const userId = authStore.user?.id

      // ❌ ไม่มี user → reset
      if (!authStore.access_token || !userId) {
        this.$reset()
        return
      }

      // 🔁 user เปลี่ยน → reset store
      if (this.ownerUserId !== userId) {
        this.$reset()
        this.ownerUserId = userId
      }

      this.loading = true
      try {
        const res = await axios.get(
          `${BASE_URL}/api/notifications`,
          headersConfig(authStore.access_token)
        )
        this.notifications = res.data.data
        console.log('Owner:', this.ownerUserId)
        console.log('Fetched for:', userId)

      } finally {
        this.loading = false
      }
    },

    async markAllAsRead() {
      const authStore = useAuthStore()
      if (!authStore.access_token) return

      const res = await axios.post(
        `${BASE_URL}/api/notifications/read-all`,
        {},
        headersConfig(authStore.access_token)
      )

      // backend ส่ง notifications กลับมาใหม่
      this.notifications = res.data.data
    },

    /**
     * Clear notifications (logout / user switch)
     */
    clear() {
      this.$reset()
    },
  },
})
