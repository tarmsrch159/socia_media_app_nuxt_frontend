import { defineStore } from 'pinia'
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'
import { useAuthStore } from './useAuthStore'


export interface Post {
    id: number
    user_id: string
    content: string
    image_url?: string
    full_image_path?: string
}

export const useFeedStore = defineStore('feed', {
    state: () => ({
        posts: [] as Post[],
        postById: null as any,
        isFeedLoading: false
    }),
    actions: {
        async fetchPosts() {
            this.isFeedLoading = true
            const authStore = useAuthStore()
            const response = await axios.get(`${BASE_URL}/api/posts`, headersConfig(authStore.access_token))

            this.posts = response.data.posts
            this.isFeedLoading = false
        },
        async fetchPostsByid(id: number) {
            this.isFeedLoading = true
            const authStore = useAuthStore()
            const response = await axios.get(`${BASE_URL}/api/posts/${id}`, headersConfig(authStore.access_token))

            this.postById = response.data
            this.isFeedLoading = false
        }
    }
})