<template>
  <div class="min-h-screen bg-slate-50/50">
    <AppLoading :visible="feedStore.isFeedLoading" fullscreen text="กำลังโหลดข้อมูล..." />
    <NavBar />

    <main class="max-w-6xl mx-auto px-4 pt-6 pb-20">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
        <!-- Sidebar Navigation -->
        <div class="hidden md:block md:col-span-3 lg:col-span-3">
          <SideBar />
        </div>

        <!-- Main Feed -->
        <div class="col-span-1 md:col-span-9 lg:col-span-6">

          <!-- Create Post Mockup -->
          <div class="bg-white border border-slate-100 rounded-xl p-4 mb-6 flex gap-4 shadow-sm">
            <Avatar :src="authStore.user.avatar" />
            <div class="flex-1">
              <input v-model="contentPost" type="text" placeholder="What's on your mind?"
                class="w-full bg-slate-50 border-none rounded-full px-4 py-2.5 text-sm font-medium hover:bg-slate-100 transition-colors focus:ring-0 cursor-pointer">

              <!-- Image Preview -->
              <div v-if="postImagePreview" class="relative mt-3 rounded-xl overflow-hidden border border-slate-200">
                <img :src="postImagePreview" class="w-full max-h-[420px] object-cover" />

                <!-- Remove Button -->
                <button @click="removeImage"
                  class="absolute top-2 right-2 bg-white/90 hover:bg-white text-slate-700 rounded-full p-1 shadow">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="w-5 h-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div class="flex items-center justify-between mt-3 px-2">
                <div class="flex items-center gap-4 text-slate-500">
                  <button class="flex items-center gap-1.5 hover:text-slate-900 transition-colors">

                    <label class="cursor-pointer text-xs font-bold flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round"
                          d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
                      </svg>

                      <span>Media</span>

                      <input name="imagePost_url" id="imagePost_url" type="file" accept="image/*" class="sr-only"
                        @change="handleSelectImage" />
                    </label>

                  </button>

                </div>
                <Button @click="submitPost" class="!py-1.5 !px-5">Post</Button>
              </div>
            </div>
          </div>


          <!-- Feed List -->
          <PostItem v-for="post in feedStore.posts || []" :key="post.id" :post="post" :currentUser="currentUser"
            :isAuthenticated="isAuthenticated" @toggleLike="toggleLike" @addComment="addComment" />

          <div class="text-center py-8">
            <p class="text-slate-400 text-sm font-medium">You've reached the end.</p>
          </div>
        </div>

        <!-- Right Side - Trending/Suggestions -->
        <div v-if="authStore.isLoggedIn && usersStore.users" class="hidden lg:block lg:col-span-3 space-y-6">
          <div class="sticky top-24">


            <div class="bg-white border border-slate-100 rounded-xl p-5">
              <h3 class="font-bold text-slate-900 mb-4 text-[15px]">Who to follow</h3>
              <div class="space-y-4">
                <div v-for="users in usersStore.users" :key="users.id" class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-slate-200">
                    <Avatar :src="users.avatar_image" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-bold text-slate-900 truncate">{{ users.name }}</p>
                    <p class="text-xs text-slate-500 truncate">@{{ users.username }}</p>
                  </div>
                  <button @click="followStore.isFollowing(users.id)
                    ? followStore.unfollow(users.id)
                    : followStore.follow(users.id)" :disabled="followStore.loading"
                    class="text-xs font-bold px-3 py-1.5 rounded-full transition" :class="followStore.isFollowing(users.id)
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-slate-900 text-white'">{{ followStore.isFollowing(users.id) ? 'Following' : 'Follow' }}
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>


<script setup lang="ts">
/**
 * =========================================================
 * Imports: Layout & UI Components
 * =========================================================
 */
import NavBar from '../components/layout/NavBar.vue'
import SideBar from '../components/layout/SideBar.vue'
import PostItem from '../components/feed/PostItem.vue'
import Button from '../components/ui/Button.vue'
import Avatar from '../components/ui/Avatar.vue'

/**
 * =========================================================
 * Imports: Composables (Mock Data)
 * ใช้สำหรับ mock post / like / comment (dev mode)
 * =========================================================
 */
import { useMockData } from '../composables/useMockData'

/**
 * =========================================================
 * Imports: Stores (Pinia)
 * =========================================================
 */
import { useFeedStore } from '../stores/useFeedStore'
import { useAuthStore } from '../stores/useAuthStore'
import { useUsersStore } from '~/stores/useUsersStore'
import { useFollowStore } from '~/stores/useFollowStore'
import { useToastStore } from '~/stores/useToastStore'

/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { ref, computed, onMounted } from 'vue'

/**
 * =========================================================
 * Imports: API
 * =========================================================
 */
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'
import AppLoading from '~/components/ui/AppLoading.vue'

/**
 * =========================================================
 * Mock Data (Temporary / Dev Only)
 * =========================================================
 */
const { currentUser, posts, toggleLike, addComment } = useMockData()

/**
 * =========================================================
 * Store Instances
 * =========================================================
 */
const feedStore = useFeedStore()
const authStore = useAuthStore()
const toastStore = useToastStore()
const usersStore = useUsersStore()
const followStore = useFollowStore()

/**
 * =========================================================
 * State: Create Post
 * =========================================================
 */
const contentPost = ref<string>('')

// รูป Post ที่เลือก (ยังไม่ถูกบันทึก)
const postImagePreview = ref<string | null>(null)
const postImageFile = ref<File | null>(null)
const isPostImageEditing = ref(false)

/**
 * =========================================================
 * Computed: Authentication State
 * =========================================================
 */
const isAuthenticated = computed(() => !!authStore.access_token)

/**
 * =========================================================
 * Action: Submit New Post
 * - ส่ง content + image (ถ้ามี)
 * - reset form
 * - reload feed
 * =========================================================
 */
const submitPost = async () => {
  try {
    const formData = new FormData()
    formData.append('content', contentPost.value)

    if (postImageFile.value) {
      formData.append('imagePost_url', postImageFile.value)
    }

    const res = await axios.post(
      `${BASE_URL}/api/post/postByuser`,
      formData,
      headersConfig(authStore.access_token, 'multipart/form-data')
    )

    // ✅ reset form
    contentPost.value = ''
    postImageFile.value = null
    postImagePreview.value = null

    // ✅ refresh feed
    await feedStore.fetchPosts()

    toastStore.add({
      message: res.data.success,
      type: 'success'
    })
  } catch (error) {
    toastStore.add({
      message: `${error}`,
      type: 'error'
    })
  }
}

/**
 * =========================================================
 * Action: Select Image for Post
 * =========================================================
 */
const handleSelectImage = (event: Event) => {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  postImageFile.value = file
  postImagePreview.value = URL.createObjectURL(file)
}

/**
 * =========================================================
 * Action: Remove Selected Image
 * =========================================================
 */
const removeImage = () => {
  postImageFile.value = null
  postImagePreview.value = null
}

/**
 * =========================================================
 * Lifecycle: onMounted
 * - Load feed
 * - Load users
 * - Load followings
 * =========================================================
 */
onMounted(() => {
  feedStore.fetchPosts()
  usersStore.fetchUsers()
  followStore.fetchFollowings()
})
</script>
