<template>
    <!-- Container หลักของแต่ละ user item (ใน followers / followings list) -->
    <div class="flex items-center justify-between px-4 py-3 hover:bg-slate-50">

        <!-- =========================
             User Info (Avatar + Name)
             ========================= -->
        <div class="flex items-center gap-3">
            <!-- รูป Avatar ของ user -->
            <Avatar :src="user.avatar_image" size="sm" />

            <!-- ชื่อ และ username -->
            <div>
                <p class="font-bold text-sm text-slate-900">
                    {{ user.name }}
                </p>
                <p class="text-xs text-slate-500">
                    @{{ user.username }}
                </p>
            </div>
        </div>

        <!-- =========================
             Follow / Following Button
             ========================= -->
        <!--
            แสดงปุ่มเฉพาะกรณีที่:
            - user คนนี้ไม่ใช่เจ้าของ account ที่ login อยู่
        -->
        <button v-if="!isOwner" @click="toggleFollow" :disabled="followStore.loading"
            class="text-xs font-bold px-3 py-1.5 rounded-full transition" :class="isFollowing
                ? 'bg-slate-200 text-slate-700'
                : 'bg-slate-900 text-white'">
            {{ isFollowing ? 'Following' : 'Follow' }}
        </button>


    </div>
</template>

<script setup lang="ts">
/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { computed } from 'vue'

/**
 * =========================================================
 * Imports: UI Components
 * =========================================================
 */
import Avatar from '~/components/ui/Avatar.vue'
import Button from '~/components/ui/Button.vue'

/**
 * =========================================================
 * Imports: Stores (Pinia)
 * =========================================================
 */
import { useAuthStore } from '~/stores/useAuthStore'
import { useFollowStore } from '~/stores/useFollowStore'

/**
 * =========================================================
 * Props
 * =========================================================
 */
// รับข้อมูล user ที่จะแสดง (เช่น user ใน follower / following list)
const props = defineProps<{ user: any }>()

/**
 * =========================================================
 * Store Instances
 * =========================================================
 */
// store ข้อมูลผู้ใช้ที่ login อยู่
const authStore = useAuthStore()

// store จัดการ follow / unfollow
const followStore = useFollowStore()

/**
 * =========================================================
 * Computed: Permission & State
 * =========================================================
 */
// เช็คว่าผู้ใช้ที่แสดงอยู่เป็นเจ้าของ account ที่ login หรือไม่
// ใช้เพื่อซ่อนปุ่ม Follow ของตัวเอง
const isOwner = computed(() => authStore.user.id === props.user.id)

// เช็คว่าผู้ใช้ที่ login follow user คนนี้อยู่หรือไม่
// อ้างอิงจาก state ใน followStore
const isFollowing = computed(() =>
    followStore.isFollowing(props.user.id)
)

/**
 * =========================================================
 * Actions
 * =========================================================
 */
// สลับสถานะ follow / unfollow
// - ถ้ากำลัง follow → unfollow
// - ถ้ายังไม่ follow → follow
const toggleFollow = () => {
    isFollowing.value
        ? followStore.unfollow(props.user.id)
        : followStore.follow(props.user.id)
}
</script>
