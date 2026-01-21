import { defineStore } from 'pinia'
import { BASE_URL, headersConfig } from '~/config/apiConfig'
import axios from 'axios'
import { useAuthStore } from './useAuthStore'
import { useToastStore } from './useToastStore'
export const useUsersStore = defineStore('users', {
    state: () => ({
        users: [] as any[],
        loading: false,
    }),
    
    actions: {
        async fetchUsers() {
            const toastStore = useToastStore()
            const authStore = useAuthStore()
            try {
                const res =  await axios.get(`${BASE_URL}/api/users`, headersConfig(authStore.access_token))
                
                this.users = res.data.data
            } catch (error) {
                console.error(error)
                toastStore.add({
                    message: 'Follow failed',
                    type: 'error'
                })
            }
        },

        
    }
})