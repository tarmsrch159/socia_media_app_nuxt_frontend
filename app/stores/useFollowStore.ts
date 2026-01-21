import { defineStore } from 'pinia'
import axios from 'axios'

/**
 * =========================================================
 * Imports: API Config
 * =========================================================
 */
import { BASE_URL, headersConfig } from '~/config/apiConfig'

/**
 * =========================================================
 * Imports: Stores ที่เกี่ยวข้อง
 * =========================================================
 */
import { useAuthStore } from './useAuthStore'
import { useToastStore } from './useToastStore'

/**
 * =========================================================
 * Interfaces: Data Structure
 * =========================================================
 */
// โครงสร้างข้อมูลผู้ที่เรากำลัง follow
interface followings {
    id: number
    name: string
    username: string
    avatar: string | null
    avatar_image: string | null
}

// โครงสร้างข้อมูลผู้ที่ follow เรา
interface followers {
    id: number
    name: string
    username: string
    avatar: string | null
    avatar_image: string | null
}

/**
 * =========================================================
 * Follow Store (Pinia)
 * =========================================================
 */
export const useFollowStore = defineStore('follow', {

    /**
     * ---------------------------------------------------------
     * State: ข้อมูลหลักของ Follow System
     * ---------------------------------------------------------
     */
    state: () => ({
        // รายชื่อผู้ที่เรา follow อยู่
        followings: [] as followings[],

        // รายชื่อผู้ที่ follow เรา
        followers: [] as followers[],

        // ใช้สำหรับควบคุม loading state (เช่น disable ปุ่ม)
        loading: false,
    }),

    /**
     * ---------------------------------------------------------
     * Getters: คำนวณค่าจาก State
     * ---------------------------------------------------------
     */
    getters: {

        /**
         * ตรวจสอบว่า userId ที่ส่งเข้ามา
         * อยู่ใน list followings หรือไม่
         * ใช้สำหรับแสดงปุ่ม Follow / Unfollow
         */
        isFollowing: (state) => {
            return (userId: number) =>
                state.followings.some(u => u.id === userId)
        },

        /**
         * ดึงเฉพาะ id ของผู้ที่ follow อยู่
         * เหมาะสำหรับ compare หรือ optimize logic
         */
        followingIds: (state) => state.followings.map(u => u.id),

    },

    /**
     * ---------------------------------------------------------
     * Actions: จัดการ API & Business Logic
     * ---------------------------------------------------------
     */
    actions: {

        /**
         * ดึงรายชื่อผู้ที่เรา follow
         */
        async fetchFollowings() {
            const authStore = useAuthStore()

            // ถ้ายังไม่ login ให้หยุด
            if (!authStore.access_token) return

            const res = await axios.get(
                `${BASE_URL}/api/me/followings`,
                headersConfig(authStore.access_token)
            )

            console.log('fetchFollowings', res.data.data)

            // update state
            this.followings = res.data.data
        },

        /**
         * ดึงรายชื่อผู้ที่ follow เรา
         */
        async fetchFollowers() {
            const authStore = useAuthStore()

            if (!authStore.access_token) return

            const res = await axios.get(
                `${BASE_URL}/api/me/followers`,
                headersConfig(authStore.access_token)
            )

            console.log('fetchFollowers', res.data.data)

            // update state
            this.followers = res.data.data
        },

        /**
         * Follow ผู้ใช้
         */
        async follow(userId: number) {
            const authStore = useAuthStore()
            const toastStore = useToastStore()

            // ป้องกันการ follow ซ้ำ
            if (this.isFollowing(userId)) return

            try {
                const res = await axios.post(
                    `${BASE_URL}/api/users/${userId}/follow`,
                    {},
                    headersConfig(authStore.access_token)
                )

                // เพิ่ม user ใหม่เข้า followings
                this.followings.push(res.data.user)
            } catch (error) {
                console.error(error)

                toastStore.add({
                    message: 'Follow failed',
                    type: 'error'
                })
            }
        },

        /**
         * Unfollow ผู้ใช้
         */
        async unfollow(userId: number) {
            const authStore = useAuthStore()

            if (!authStore.access_token) return

            try {
                await axios.delete(
                    `${BASE_URL}/api/users/${userId}/delete`,
                    headersConfig(authStore.access_token)
                )

                // ลบ user ออกจาก followings
                this.followings = this.followings.filter(u => u.id !== userId)
            } catch (error) {
                console.error(error)
            }
        },
    }
})
