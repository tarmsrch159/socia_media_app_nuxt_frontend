export default defineNuxtRouteMiddleware((to, from) => {
    const authStore = useAuthStore()
    if (!authStore.access_token) {
        return navigateTo('/auth/login')
    }
})