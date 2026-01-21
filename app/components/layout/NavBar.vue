<script setup lang="ts">
import Button from '../ui/Button.vue'
import Avatar from '../ui/Avatar.vue'
import { useAuthStore } from '~/stores/useAuthStore'
import { ref, onMounted, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'
import { useToastStore } from '~/stores/useToastStore'
import { useNotificationStore } from '~/stores/useNotificationStore'
import AppLoading from '../ui/AppLoading.vue'

// ================================
// Dependencies
// ================================
const toastStore = useToastStore()
const authStore = useAuthStore()
const router = useRouter()
const notificationStore = useNotificationStore()

// ================================
// UI State
// ================================
const isDropdownOpen = ref(false)
// =========================
// User Search State
// =========================
const search = ref('')            // search keyword
const users = ref<any[]>([])      // search result list
const isSearching = ref(false)    // loading state
const showResult = ref(false)     // dropdown visibility


const isNotiOpen = ref(false)

let debounceTimer: any = null

// =========================
// Watch search input
// - debounce API call
// - hide result if input is empty
// =========================
watch(search, (q) => {
  clearTimeout(debounceTimer)

  // If input is empty → reset state
  if (!q.trim()) {
    users.value = []
    showResult.value = false
    return
  }

  // Debounce API request
  debounceTimer = setTimeout(async () => {
    try {
      isSearching.value = true

      const res = await axios.get(
        `${BASE_URL}/api/users/search`,
        {
          params: { q },
          ...headersConfig(authStore.access_token)
        }
      )

      users.value = res.data.data
      showResult.value = true
    } catch (error) {
      users.value = []
    } finally {
      isSearching.value = false
    }
  }, 400)
})

watch(
  () => authStore.user?.id,
  (id) => {
    if (!id) {
      notificationStore.clear()
    } else {
      notificationStore.fetchNotifications()
    }
  },
  { immediate: true }
)

// =========================
// Navigate to user profile
// =========================
const goToUser = (user: any) => {
  showResult.value = false
  search.value = ''
  router.push(`/profile/${user.name}`)
}

const isLoggingOut = ref(false)

// ================================
// Logout user (Backend + Frontend)
// ================================
const userLogout = async () => {
  if (isLoggingOut.value) return   // ⛔ กันกดซ้ำ

  isLoggingOut.value = true
  try {
    await axios.post(
      `${BASE_URL}/api/user/logout`,
      null,
      {
        ...headersConfig(authStore.access_token)
      }
    )
    authStore.logout()
    notificationStore.clear()
    router.push('/auth/login')
  } catch (error: any) {
    // ✅ ถ้า token ตายแล้ว → ถือว่า logout สำเร็จ
    if (error?.response?.status !== 401) {
      console.error('Logout failed:', error)
      toastStore.add({
        message: 'Logout failed. Please try again.',
        type: 'error'
      })
      return
    }
  }

  // ✅ clear frontend state เสมอ
  authStore.logout()
  router.push('/auth/login')
}

onMounted(async () => {

  document.addEventListener('click', () => {
    isNotiOpen.value = false
  })
})

</script>

<template>
  <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
  <AppLoading  :visible="isLoggingOut" fullscreen text="กำลังออกจากระบบ..." />
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2">
        <div class="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-white">
            <path
              d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.75 3c1.995 0 3.804 1.005 4.815 2.522C13.77 4.202 15.022 3 17 3c2.477.001 4.5 2.016 4.5 4.51 0 .252-.014.499-.039.742.827.818 1.487 1.767 1.956 2.766.196-.28.326-.59.383-.902a6.002 6.002 0 00-4.603-6.936A6 6 0 0017.002 2c-3.315 0-6 2.686-6 6v.002c0 1.336 2 4.002 2 4.002S12.33 4 17.002 4H17z" />

            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <span class="font-bold text-lg tracking-tight">Social<span class="text-slate-400">App</span></span>
      </NuxtLink>

      <!-- User Search -->
      <div class="hidden md:flex flex-1 max-w-md mx-8 relative">

        <!-- Search Icon -->
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24"
            stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </div>

        <!-- Search Input -->
        <input v-model="search" type="text" placeholder="Search users..." class="block w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm
           focus:border-slate-300 focus:bg-white focus:outline-none focus:ring-4
           focus:ring-slate-100 transition-all font-medium" @focus="showResult = true" />

        <!-- Search Result Dropdown -->
        <div v-show="showResult && (users.length || isSearching)" class="absolute top-full mt-2 w-full bg-white rounded-xl shadow-lg
           border border-slate-100 z-50 overflow-hidden">
          <!-- Loading State -->
          <div v-if="isSearching" class="p-4 text-sm text-slate-400">
            Searching...
          </div>

          <!-- User List -->
          <button v-for="user in users" :key="user.id" @click="goToUser(user)" class="w-full flex items-center gap-3 p-3 hover:bg-slate-50
             transition text-left">
            <Avatar :src="user.avatar_image" size="sm" />

            <div>
              <p class="font-medium text-slate-700">{{ user.name }}</p>
              <p class="text-xs text-slate-400">@{{ user.username }}</p>
            </div>
          </button>

          <!-- Empty State -->
          <div v-if="!isSearching && !users.length" class="p-4 text-sm text-slate-400">
            No users found
          </div>
        </div>
      </div>


      <!-- Right Actions -->
      <div class="flex items-center gap-3 relative">
        <!-- Notification Button -->
        <Button v-if="authStore.access_token" variant="ghost" class="!px-2 relative"
          @click.stop="isNotiOpen = !isNotiOpen">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9a6 6 0 10-12 0v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a3 3 0 11-5.714 0" />
          </svg>

          <!-- Dot (unread) -->
          <span v-if="notificationStore.unreadCount > 0" class="absolute -top-1 -right-1 text-[10px] bg-red-500 text-white
         w-4 h-4 rounded-full flex items-center justify-center">
            {{ notificationStore.unreadCount }}
          </span>
        </Button>


        <!-- User Profile Dropdown Trigger -->
        <div class="flex items-center gap-2 cursor-pointer p-1 rounded-full hover:bg-slate-50 transition-colors"
          @click="isDropdownOpen = !isDropdownOpen">
          <Avatar :src="authStore.user.avatar" size="sm"
            class="ring-2 ring-transparent group-hover:ring-slate-200 transition-all" />
          <span class="font-medium text-sm text-slate-700 hidden sm:block">{{ authStore.user.name }}</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
            class="w-5 h-5 text-slate-400 transition-transform duration-200" :class="{ 'rotate-180': isDropdownOpen }">
            <path fill-rule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clip-rule="evenodd" />
          </svg>
        </div>

        <!-- Dropdown Menu -->
        <div v-show="isDropdownOpen"
          class="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden transform origin-top-right transition-all z-50">
          <!-- Header -->
          <NuxtLink :to="`/profile/${authStore.user.name}`">
            <div class="p-4 border-b border-slate-50 shadow-sm mx-2 mt-2 rounded-lg bg-white">
              <div
                class="flex items-center gap-3 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] p-3 rounded-lg border border-slate-50">
                <Avatar :src="authStore.user.avatar" size="md" />
                <div>
                  <h3 class="font-bold text-slate-900">{{ authStore.user.name }}</h3>
                  <p class="text-xs text-slate-500">See your profile</p>
                </div>
              </div>
            </div>
          </NuxtLink>
          <!-- Menu Items -->
          <div v-if="authStore.access_token" class="p-2 space-y-1">


            <!-- <a href="#" class="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group">
              <div
                class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                  <path fill-rule="evenodd"
                    d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 000 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.819l1.019-.393c.115-.044.283-.032.45.083a7.49 7.49 0 00.985.57c.182.088.277.228.297.348l.177 1.072c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.393a1.875 1.875 0 002.28-.819l.922-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 000-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.819l-1.02.393c-.114.044-.282.033-.45-.083a7.491 7.491 0 00-.985-.57c-.182-.088-.277-.228-.297-.348l-.178-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z"
                    clip-rule="evenodd" />
                </svg>
              </div>
              <div>
                <span class="block font-medium text-slate-700">Settings & Privacy</span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                class="w-5 h-5 ml-auto text-slate-400">
                <path fill-rule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clip-rule="evenodd" />
              </svg>
            </a> -->
            
             <!-- Reset Password -->
            <button class="w-full flex items-center gap-3 p-3 rounded-lg
         hover:bg-slate-50 transition-colors group text-left">

              <!-- Icon -->
              <div class="w-9 h-9 rounded-full bg-slate-100
           flex items-center justify-center
           text-slate-600
           group-hover:bg-slate-200
           transition-all">

                <!-- Key / Reset Password Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                  <path fill-rule="evenodd"
                    d="M15.75 5.25a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zm-7.5 0a3.75 3.75 0 003.75 3.75h.086l1.932 1.932a.75.75 0 001.06 0l.44-.44 1.282 1.282a.75.75 0 001.06 0l.94-.94a.75.75 0 000-1.06l-1.282-1.282.44-.44a.75.75 0 000-1.06l-1.932-1.932V9A3.75 3.75 0 008.25 5.25z"
                    clip-rule="evenodd" />
                </svg>
              </div>

              <!-- Text -->
              <NuxtLink to="/auth/forgot_reset_password?mode=reset">
                <span class="font-medium text-slate-700">
                  Reset password
                </span>
              </NuxtLink>

            </button>



            <button @click="userLogout" :disabled="isLoggingOut"
              class="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group text-left">
              <div
                class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                  <path fill-rule="evenodd"
                    d="M12 2.25a.75.75 0 01.75.75v9a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM6.166 5.106a.75.75 0 010 1.06 8.25 8.25 0 1011.668 0 .75.75 0 111.06-1.06 9.75 9.75 0 11-12.728 0z"
                    clip-rule="evenodd" />
                </svg>
              </div>
              <span class="font-medium text-slate-700">Log Out</span>
            </button>
          </div>
          <div v-else>


            <NuxtLink to="/auth/login"
              class="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors group text-left">
              <div
                class="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-200 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6A2.25 2.25 0 005.25 5.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M18.75 12l-6-6m6 6l-6 6" />
                </svg>
              </div>

              <span class="font-medium text-slate-700">Login</span>
            </NuxtLink>

          </div>



        </div>

        <!-- Notification Dropdown -->
        <div v-show="isNotiOpen" class="absolute top-full right-12 mt-2 w-96
         bg-white rounded-xl
         shadow-[0_4px_20px_-2px_rgba(0,0,0,0.1)]
         border border-slate-100
         overflow-hidden
         z-50">
          <!-- Header -->
          <div class="p-4 border-b border-slate-100 flex items-center justify-between">
            <h3 class="font-bold text-slate-900">Notifications ({{ notificationStore.notifications.length }})</h3>
            <button @click.prevent="notificationStore.markAllAsRead" class="text-xs text-indigo-600 hover:underline">
              Mark all as read
            </button>
          </div>

          <!-- Notification List -->
          <div class="max-h-96 overflow-y-auto">


            <!-- Item -->
            <div v-for="noti in notificationStore.notifications" :key="noti.id"
              class="flex gap-3 p-4 hover:bg-slate-50 transition cursor-pointer"
              :class="!noti.read_at ? 'bg-slate-50' : 'opacity-70'">
              <Avatar :src="noti.data.actor.avatar_image" size="sm" />
              <div class="flex-1">
                <p class="text-sm text-slate-700">
                  <span class="font-semibold">{{ noti.data.actor.name }}</span> {{ noti.data.message }}
                </p>
                <p class="text-xs text-slate-400 mt-0.5">
                  {{ noti.created_time }}
                </p>
              </div>
              <span v-if="!noti.read_at" class="w-2 h-2 bg-indigo-500 rounded-full mt-2"></span>
            </div>

            <!-- Empty State -->
            <div v-if="!notificationStore.notifications.length" class="p-6 text-center text-sm text-slate-400">
              No new notifications
            </div>
          </div>

          <!-- Footer -->
          <!-- <div class="p-3 border-t border-slate-100 text-center">
            <NuxtLink to="/notifications" class="text-sm font-medium text-indigo-600 hover:underline">
              View all notifications
            </NuxtLink>
          </div> -->
        </div>

      </div>
    </div>
  </header>
</template>
