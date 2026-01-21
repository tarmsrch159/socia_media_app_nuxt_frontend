<template>
  <div class="min-h-screen bg-slate-50/50 flex items-center justify-center p-4">
    <div class="max-w-md w-full">

      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-2xl font-black text-slate-900 mb-2">
          {{ ui.title }}
        </h1>
        <p class="text-slate-500 text-sm">
          {{ ui.description }}
        </p>
      </div>

      <!-- Card -->
      <div class="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm">
        <form @submit.prevent="mode === 'reset' ? handleResetPassword() : handleForgot()" class="space-y-4">

          <Input v-if="mode === 'forgot'" v-model="email" label="Email Address" placeholder="you@example.com"
            type="email" />

          <Input v-if="mode === 'reset'" v-model="form.oldPassword" label="oldPassword" placeholder="Old password"
            type="password" />
          <Input v-if="mode === 'reset'" v-model="form.password" label="New Password" placeholder="New password"
            type="password" />

          <Input v-if="mode === 'reset'" v-model="form.password_confirmation" label="Confirm Password"
            placeholder="Confirm your password" type="password" />

          <div class="pt-2">
            <Button block size="lg">
              {{ ui.button }}
            </Button>
          </div>

        </form>

        <!-- Back to login -->
        <div v-if="mode === 'forgot'" class="mt-6 text-center text-sm">
          <NuxtLink to="/auth/login" class="font-medium text-indigo-600 hover:text-indigo-500">
            ← Back to sign in
          </NuxtLink>


        </div>

        <!-- Back to login -->
        <div v-if="mode === 'reset'" class="mt-6 text-center text-sm">
          <NuxtLink to="/" class="font-medium text-indigo-600 hover:text-indigo-500">
            ← Back to main
          </NuxtLink>
        </div>

      </div>

    </div>
  </div>
</template>
<script setup lang="ts">
/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

/**
 * =========================================================
 * Imports: UI Components
 * =========================================================
 */
import Input from '~/components/ui/Input.vue'
import Button from '~/components/ui/Button.vue'

/**
 * =========================================================
 * Imports: API
 * =========================================================
 */
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'

/**
 * =========================================================
 * Imports: Stores
 * =========================================================
 */
import { useAuthStore } from '#imports'
import { useToastStore } from '#imports'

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
const route = useRoute()

/**
 * =========================================================
 * Types
 * =========================================================
 */
type Mode = 'forgot' | 'reset'

/**
 * =========================================================
 * State
 * =========================================================
 */
// email สำหรับ forgot password
const email = ref('')

// form สำหรับ reset password
const form = ref({
  oldPassword: '',
  password: '',
  password_confirmation: ''
})

/**
 * =========================================================
 * Computed: Mode Detection
 * =========================================================
 */
// เช็คจาก query string ว่าเป็นหน้า reset หรือไม่
const isResetPassword = computed(() => route.query.mode === 'reset')

// กำหนดโหมดของหน้า (forgot / reset)
const mode = computed<Mode>(() =>
  route.query.mode === 'reset' ? 'reset' : 'forgot'
)

/**
 * =========================================================
 * Computed: UI Content
 * =========================================================
 */
// กำหนด title / description / button text ตามโหมด
const ui = computed(() => {
  if (mode.value === 'reset') {
    return {
      title: 'Reset password',
      description: 'Enter your new password below',
      button: 'Reset password',
    }
  }

  return {
    title: 'Forgot your password?',
    description: 'Enter your email and we’ll send you a reset link',
    button: 'Send reset link',
  }
})

/**
 * =========================================================
 * Actions: Forgot Password
 * =========================================================
 */
const handleForgot = async () => {
  try {
    const res = await axios.post(
      `${BASE_URL}/api/forgot-password`,
      { email: email.value }
    )

    alert('check your email')
    alert('reset link sent to ' + email.value)
    console.log('res forgot password', res)
  } catch (error) {
    // error handling ยังไม่ได้ implement (คงไว้ตามโค้ดเดิม)
  }

  console.log('send reset link to', email.value)
}

/**
 * =========================================================
 * Actions: Reset Password
 * =========================================================
 */
const handleResetPassword = async () => {
  // ตรวจสอบว่ารหัสผ่านตรงกันหรือไม่
  if (form.value.password !== form.value.password_confirmation) {
    toastStore.add({
      message: 'Password not match',
      type: 'error'
    })
    return
  }

  try {
    const res = await axios.post(
      `${BASE_URL}/api/reset-password`,
      form.value,
      headersConfig(authStore.access_token)
    )

    toastStore.add({
      message: res.data.message,
      type: 'success'
    })
  } catch (err: any) {
    toastStore.add({
      message: `${err.response?.data?.message}`,
      type: 'error'
    })
  }
}
</script>

