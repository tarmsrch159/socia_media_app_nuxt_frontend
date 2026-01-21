<template>
    <div class="min-h-screen bg-slate-50/50 flex items-center justify-center p-4">
    <AppLoading :visible="authStore.isLoading" fullscreen text="กำลังสมัครสมาชิก..." />
        <div class="max-w-md w-full">
            <!-- Logo / Header -->
            <div class="text-center mb-8">
                <h1 class="text-2xl font-black text-slate-900 mb-2">Create an account</h1>
                <p class="text-slate-500 text-sm">Join our community today</p>
            </div>

            <!-- Register Card -->
            <div class="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm">
                <form @submit.prevent="handleRegister" class="space-y-4">

                    <Input v-model="form.name" label="Full Name" placeholder="What should we call you?" type="text" />

                    <Input v-model="form.username" label="Username" placeholder="What's your username?" type="text" />

                    <Input v-model="form.email" label="Email Address" placeholder="you@example.com" type="email" />

                    <Input @keydown.space.prevent v-model="form.password" label="Password"
                        placeholder="Create a password" type="password" />

                    <Input @keydown.space.prevent v-model="form.confirmPassword" label="Confirm Password"
                        placeholder="Confirm your password" type="password" />

                    <div class="pt-2">
                        <Button block size="lg">
                            Sign Up
                        </Button>
                    </div>

                </form>

                <div class="mt-6 text-center text-sm">
                    <p class="text-slate-500">
                        Already have an account?
                        <NuxtLink to="/auth/login" class="font-bold text-indigo-600 hover:text-indigo-700">
                            Sign in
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
 * State: Register Form
 * =========================================================
 */
const form = reactive({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
})

/**
 * =========================================================
 * Actions: Register
 * =========================================================
 */
const handleRegister = async () => {
    // Debug: แสดงค่าที่ผู้ใช้กรอกก่อนส่งไป backend
    console.log('Registering with:', form)

    // เปิด loading state
    authStore.isLoading = true

    try {
        // เรียก API สมัครสมาชิก
        const response = await axios.post(
            `${BASE_URL}/api/user/register`,
            form
        )

        authStore.isLoading = false

        // สมัครสำเร็จ → แจ้งเตือน
        toastStore.add({
            message: 'Account created successfully! Redirecting...',
            type: 'success',
            duration: 2000
        })

        // หน่วงเวลาเล็กน้อยก่อน redirect ไปหน้า login
        setTimeout(() => {
            router.push('/auth/login')
        }, 2000)
    } catch (error: any) {
        // กรณีสมัครไม่สำเร็จ
        authStore.isLoading = false

        toastStore.add({
            message:
                error.response?.data?.message ||
                'Registration failed. Please try again.',
            type: 'error'
        })
    }
}
</script>

