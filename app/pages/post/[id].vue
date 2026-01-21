<template>
    <div class="min-h-screen bg-slate-50/50">
        <NavBar />

        <main class="max-w-5xl mx-auto px-0 md:px-4 pt-4 pb-20">
            <PostCard v-if="feedStore.postById" :postByid="feedStore.postById.data"  :currentUser="authStore.user"
                :isAuthenticated="isAuthenticated" />

            <div v-else class="text-center text-slate-400 py-20">
                Loading...
            </div>
        </main>
    </div>
</template>
<script setup>
/**
 * =========================================================
 * Imports: Layout & Components
 * =========================================================
 */
import NavBar from "~/components/layout/NavBar.vue"
import PostCard from "~/components/feed/Postcard.vue"

/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'

/**
 * =========================================================
 * Imports: API (ยังไม่ได้ใช้งานในไฟล์นี้โดยตรง)
 * =========================================================
 */
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'

/**
 * =========================================================
 * Imports: Stores (Pinia)
 * =========================================================
 */
import { useAuthStore } from '~/stores/useAuthStore'
import { useFeedStore } from '~/stores/useFeedStore'

/**
 * =========================================================
 * Router & Store Instances
 * =========================================================
 */
const route = useRoute()
const authStore = useAuthStore()
const feedStore = useFeedStore()

/**
 * =========================================================
 * Computed: Authentication State
 * ตรวจสอบว่าผู้ใช้ login อยู่หรือไม่
 * =========================================================
 */
const isAuthenticated = computed(() => !!authStore.access_token)

/**
 * =========================================================
 * Lifecycle: onMounted
 * ดึงโพสต์ของ user ตาม id จาก route params
 * =========================================================
 */
onMounted(() => {
    feedStore.fetchPostsByid(route.params.id)
})
</script>


<style lang="scss" scoped></style>