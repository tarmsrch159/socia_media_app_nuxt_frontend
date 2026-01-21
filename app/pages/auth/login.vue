<template>
    <div class="min-h-screen bg-slate-50/50 flex items-center justify-center p-4">
    <AppLoading :visible="authStore.isLoading" fullscreen text="กำลังเข้าสู่ระบบ..." />
        <div class="max-w-md w-full">
            <!-- Logo / Header -->
            <div class="text-center mb-8">
                <h1 class="text-2xl font-black text-slate-900 mb-2">Welcome back</h1>
                <p class="text-slate-500 text-sm">Sign in to your account to continue</p>
            </div>

            <!-- Login Card -->
            <div class="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <form @submit.prevent="handleLogin" class="space-y-4">

                    <Input v-model="form.user.email" label="Email Address" placeholder="you@example.com" type="email" />

                    <Input v-model="form.user.password" label="Password" placeholder="Enter your password"
                        type="password" @keydown.space.prevent />

                    <div class="flex items-center justify-end text-sm">
                        <NuxtLink to="/auth/forgot_reset_password" class="font-medium text-indigo-600 hover:text-indigo-500">
                            Forgot password?</NuxtLink>
                       
                    </div>

                    <div class="pt-2">
                        <Button block size="lg">
                            Sign In
                        </Button>
                    </div>

                </form>

                <div class="mt-6 text-center text-sm">
                    <p class="text-slate-500">
                        Don't have an account?
                        <NuxtLink to="/auth/register" class="font-bold text-indigo-600 hover:text-indigo-700">
                            Sign up
                        </NuxtLink>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
/**
 * =========================================================
 * Imports: UI Components
 * =========================================================
 */
import Button from '~/components/ui/Button.vue'
import Input from '~/components/ui/Input.vue'

/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

/**
 * =========================================================
 * Imports: API
 * =========================================================
 */
import axios from 'axios'
import { BASE_URL } from '~/config/apiConfig'

/**
 * =========================================================
 * Imports: Stores (Pinia)
 * =========================================================
 */
import { useAuthStore } from '~/stores/useAuthStore'
import { useToastStore } from '~/stores/useToastStore'
import AppLoading from '~/components/ui/AppLoading.vue'

/**
 * =========================================================
 * Store Instances
 * =========================================================
 */
const authStore = useAuthStore()
const toastStore = useToastStore()

/**
 * =========================================================
 * Router
 * =========================================================
 */
const router = useRouter()

/**
 * =========================================================
 * State: Login Form
 * =========================================================
 */
const form = reactive({
    user: {
        email: '',
        password: ''
    }
})

/**
 * =========================================================
 * Page Meta
 * =========================================================
 */
// หน้า login อนุญาตเฉพาะ guest (ยังไม่ login)
definePageMeta({
    middleware: 'guest'
})

/**
 * =========================================================
 * Actions: Login
 * =========================================================
 */
const handleLogin = async () => {
    // เปิด loading state
    authStore.isLoading = true

    try {
        // เรียก API login
        const response = await axios.post(
            `${BASE_URL}/api/user/login`,
            form.user
        )

        authStore.isLoading = false

        // ถ้า API ส่ง error กลับมา
        if (response.data.error) {
            toastStore.add({
                message: response.data.error,
                type: 'error'
            })
        } else {
            // login สำเร็จ → set state ใน authStore
            authStore.setIsloggedIn()
            authStore.setUser(response.data.user)
            authStore.setToken(response.data.access_token)

            toastStore.add({
                message: 'Login successful',
                type: 'success'
            })

            // redirect ไปหน้า home
            router.push('/')
        }
    } catch (error) {
        // กรณี error จาก server / network
        authStore.isLoading = false

        toastStore.add({
            message: 'Login failed',
            type: 'error'
        })
    }
}
</script>

