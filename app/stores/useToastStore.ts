import { defineStore } from 'pinia'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

export const useToastStore = defineStore('toast', {
  state: () => ({
    toasts: [] as Toast[],
  }),
  actions: {
    add(toast: Omit<Toast, 'id'>) {
      const id = Date.now().toString() + Math.random().toString(36).substring(2)
      const newToast = { ...toast, id, duration: toast.duration || 3000 }
      
      this.toasts.push(newToast)

      if (newToast.duration > 0) {
        setTimeout(() => {
          this.remove(id)
        }, newToast.duration)
      }
    },
    remove(id: string) {
      this.toasts = this.toasts.filter(t => t.id !== id)
    },
  },
})
