<template>
    <Card class="mb-4 animate-fade-in-up">
        <!-- Header -->
        <div class="p-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <NuxtLink :to="`/profile/${post.user.name}`">
                    <Avatar :src="post.user.avatar_image" />
                </NuxtLink>
                <div>
                    <NuxtLink :to="`/profile/${post.user.name}`">
                        <h3 class="font-bold text-slate-900 text-[15px] leading-tight">{{ post.user.name }}</h3>
                    </NuxtLink>
                    <NuxtLink :to="`/post/${post.id}`" class="text-slate-500 text-sm hover:underline">
                        <p class="text-slate-500 text-sm">
                            {{ post.created_time }}
                        </p>
                    </NuxtLink>

                </div>
            </div>
            <!-- More Actions -->
            <div class="relative" v-if="isAuthenticated && isOwner">
                <IconButton @click="showMenu = !showMenu" class="hover:bg-slate-100">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="w-5 h-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z
                   M12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z
                   M18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                </IconButton>

                <!-- Dropdown -->
                <div v-if="showMenu" class="fixed inset-0 z-10" @click.self="showMenu = false">
                    <!-- Dropdown -->
                    <Transition name="fade-scale">
                        <div class="absolute right-4 top-16 w-44
                   bg-white/90 backdrop-blur
                   border border-slate-200/70
                   rounded-2xl shadow-lg
                   overflow-hidden z-20">
                            <!-- Edit -->
                            <button @click="handleEdit" class="w-full flex items-center gap-3 px-4 py-3
                       text-sm font-medium text-slate-700
                       hover:bg-slate-100 transition">
                                ✏️ Edit post
                            </button>

                            <div class="h-px bg-slate-100"></div>

                            <!-- Delete -->
                            <button @click="handleDelete" class="w-full flex items-center gap-3 px-4 py-3
                       text-sm font-medium text-red-600
                       hover:bg-red-50 transition">
                                🗑 Delete post
                            </button>
                        </div>
                    </Transition>
                </div>

            </div>


        </div>

        <!-- Content -->
        <div class="px-4 pb-2">
            <p class="text-slate-800 whitespace-pre-line leading-relaxed">{{ post.content }}</p>
        </div>

        <div v-if="post.full_image_path" class="mt-2">
            <img :src="post.full_image_path" :alt="post.name" class="w-full h-auto object-cover max-h-[500px]"
                loading="lazy" />
        </div>

        <!-- Actions -->
        <div class="p-3 border-t border-slate-50 flex items-center justify-between mt-2">
            <div class="flex items-center gap-1">
                <IconButton :disabled="!isAuthenticated" :active="likeStore.likes[post.id]" @click="toggle(post.id)"
                    color="text-pink-500 bg-pink-50">
                    <svg xmlns="http://www.w3.org/2000/svg" :fill="likeStore.likes[post.id] ? 'currentColor' : 'none'"
                        viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                    <span v-if="likeStore.counts[post.id] > 0" class="text-xs font-semibold">


                        {{ likeStore.counts[post.id] ?? post.likes_count }}
                    </span>
                </IconButton>

                <IconButton>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                    </svg>
                    <span v-if="commentStore.comments[post.id]?.length > 0" class="text-xs font-semibold">
                        {{ commentStore.comments[post.id]?.length }}
                    </span>
                </IconButton>

                <IconButton>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
                    </svg>
                </IconButton>
            </div>

            <IconButton>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                    stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                        d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                </svg>
            </IconButton>
        </div>

        <!-- Comments Section -->
        <div class="bg-slate-50/50 p-4 border-t border-slate-100">
            <!-- Input -->
            <div class="flex gap-3 mb-4">
                <Avatar :src="authStore.user.avatar" size="sm" class="mt-1" />
                <div class="flex-1 relative">
                    <input v-model="commentForm.content" @keyup.enter="handleSubmitComment" type="text"
                        placeholder="Write a comment..."
                        class="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-100 transition-all font-medium" />
                    <button @click="handleSubmitComment"
                        class="absolute right-2 top-2 text-slate-400 hover:text-slate-900 transition-colors p-1"
                        :disabled="!commentForm.content.trim() || !isAuthenticated">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                            <path
                                d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- List -->
            <div class="space-y-3" v-if="commentStore.comments[post.id] && commentStore.comments[post.id].length > 0">
                <div v-for="comment in commentStore.comments[post.id]" :key="comment.id" class="flex gap-3 group">
                    <div
                        class="w-8 flex-shrink-0 font-bold text-xs bg-slate-200 h-8 rounded-full flex items-center justify-center text-slate-500">
                        <!-- Profile user mockup -->
                        <img :src="comment.user.avatar || `https://picsum.photos/400/400?random=${comment.id}`" alt=""
                            class="w-full h-full object-cover rounded-full">
                        <!-- {{ comment.user.charAt(0) }} -->
                        <!-- {{ comment.content }} -->
                    </div>
                    <div class="flex-1">
                        <div
                            class="bg-slate-100/70 p-3 rounded-r-xl rounded-bl-xl inline-block max-w-[90%] group-hover:bg-slate-100 transition-colors">
                            <p class="text-xs font-bold text-slate-900 mb-0.5">
                                {{ comment.user.name }}
                                <!-- {{ comment.user }} -->
                            </p>
                            <p class="text-sm text-slate-800">
                                {{ comment.content }}
                                <!-- {{ comment.text }} -->
                            </p>
                        </div>
                        <div class="flex items-center gap-3 mt-1 ml-1 text-[11px] font-medium text-slate-400">
                            <span>
                                <!-- {{ comment.time }} -->
                                {{ comment.created_time }}
                            </span>
                            <button class="hover:text-slate-900">Like</button>
                            <button class="hover:text-slate-900">Reply</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ================= EDIT POST MODAL ================= -->
        <Teleport to="body">
            <div v-if="showEditModal" class="fixed inset-0 z-[9999]">
                <!-- overlay -->
                <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="showEditModal = false"></div>

                <!-- modal -->
                <div class="relative min-h-screen flex items-center justify-center p-4">
                    <div class="w-full max-w-lg bg-white rounded-2xl shadow-xl p-5 animate-fade-in-up">
                        <h3 class="text-lg font-bold text-slate-900 mb-4">
                            ✏️ Edit Post
                        </h3>

                        <!-- Image Preview -->
                        <div class="mb-4">
                            <!-- preview รูปเดิม หรือ รูปใหม่ -->
                            <div v-if="imagePreview" class="relative">
                                <img :src="imagePreview"
                                    class="w-full max-h-[300px] object-cover rounded-xl border border-slate-200" />

                                <!-- remove image -->
                                <button @click="removeImage"
                                    class="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-lg hover:bg-black/80">
                                    Remove
                                </button>
                            </div>
                            <button class="flex items-center gap-1.5 hover:text-slate-900 transition-colors">
                                <!-- upload -->
                                <label class="cursor-pointer text-xs font-bold flex items-center gap-1.5 mt-5">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
                                    </svg>
                                    <span>Media</span>
                                    <input type="file" accept="image/*" class="hidden" @change="handleImageChange" />
                                </label>
                            </button>

                        </div>

                        <textarea v-model="editContent" rows="5" class="w-full border border-slate-200 rounded-xl p-3 text-sm
                               focus:outline-none focus:ring-2 focus:ring-slate-100" />

                        <div class="flex justify-end gap-2 mt-4">
                            <button @click="showEditModal = false"
                                class="px-4 py-2 text-sm rounded-xl bg-slate-100 hover:bg-slate-200">
                                Cancel
                            </button>

                            <button @click="submitEditPost"
                                class="px-4 py-2 text-sm rounded-xl bg-slate-900 text-white hover:bg-slate-800">
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>
    </Card>
</template>
<script setup lang="ts">
/**
 * =========================================================
 * Imports: UI Components
 * =========================================================
 */
import Card from '../ui/Card.vue'
import Avatar from '../ui/Avatar.vue'
import IconButton from '../ui/IconButton.vue'

/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { ref, reactive, onMounted } from 'vue'

/**
 * =========================================================
 * Imports: Stores (Pinia)
 * =========================================================
 */
import { useLikeStore } from '~/stores/useLikeStore'
import { useCommentStore } from '~/stores/useCommentStore'
import { useAuthStore } from '~/stores/useAuthStore'
import { useToastStore } from '~/stores/useToastStore'

/**
 * =========================================================
 * Imports: API
 * =========================================================
 */
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'


/**
 * =========================================================
 * Store Instances
 * =========================================================
 */
// store ผู้ใช้ที่ login อยู่
const authStore = useAuthStore()

// store จัดการ like
const likeStore = useLikeStore()

// store จัดการ comment
const commentStore = useCommentStore()

// store toast แจ้งเตือน
const toastStore = useToastStore()

/**
 * =========================================================
 * Props
 * =========================================================
 */
// post: ข้อมูล post
// currentUser: user ที่ login (ส่งมาจาก parent)
// isAuthenticated: ใช้เช็คว่าล็อกอินแล้วหรือยัง
const props = defineProps<{
    post: any
    currentUser: any
    isAuthenticated: boolean
}>()

/**
 * =========================================================
 * Emits
 * =========================================================
 */
// ใช้สื่อสาร event กลับไปที่ parent component
const emit = defineEmits(['toggleLike', 'addComment'])

/**
 * =========================================================
 * State: Like
 * =========================================================
 */
// toggle like ผ่าน likeStore
const toggle = (postId: number) => {
    likeStore.toggleLike(postId)
}

/**
 * =========================================================
 * State: Comment
 * =========================================================
 */
// เก็บข้อความ comment (unused แต่คงไว้ตามของเดิม)
const commentText = ref('')

// form comment ที่จะส่งไป API
const commentForm = reactive({
    user_id: authStore.user.id,
    content: '',
})

const showMenu = ref(false)
const showEditModal = ref(false)
const editContent = ref('')
const selectedImage = ref<File | null>(null)
const imagePreview = ref<string | null>(null)
// เช็คว่าเป็นเจ้าของโพสไหม
const isOwner = computed(() => {
    return authStore.user?.id === props.post.user.id
})

const handleEdit = () => {
    showMenu.value = false
    editContent.value = props.post.content // ดึงข้อมูลเก่า
    showEditModal.value = true
    // รูปเดิม
    imagePreview.value = props.post.full_image_path || null
    selectedImage.value = null
}

const handleImageChange = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return

    selectedImage.value = file
    imagePreview.value = URL.createObjectURL(file)
}

const removeImage = () => {
    selectedImage.value = null
    imagePreview.value = null
}

const submitEditPost = async () => {

    try {
        const formData = new FormData()
        formData.append('content', editContent.value)
        if (selectedImage.value) {
            formData.append('imagePost_url', selectedImage.value)
        }
        await axios.put(
            `${BASE_URL}/api/user/post/${props.post.id}/update`,
            formData,
            headersConfig(authStore.access_token, 'multipart/form-data')
        )

        toastStore.add({
            message: 'Post updated successfully',
            type: 'success'
        })

        showEditModal.value = false

        // วิธีง่ายสุด
        window.location.reload()

    } catch (error) {
        toastStore.add({
            message: 'Update failed',
            type: 'error'
        })
    }
}



const handleDelete = async () => {
    showMenu.value = false

    if (!confirm('คุณต้องการลบโพสนี้ใช่หรือไม่?')) return

    try {
        console.log('delete post', props.post.id)
        const res = await axios.delete(
            `${BASE_URL}/api/user/post/${props.post.id}`,
            headersConfig(authStore.access_token)
        )

        // ✅ reload หน้า
        window.location.reload()

    } catch (error) {
        toastStore.add({
            message: 'Delete failed',
            type: 'error'
        })
    }
}


/**
 * =========================================================
 * Actions: Like
 * =========================================================
 */
// ยิง event toggleLike กลับไปที่ parent
const handleLike = () => {
    emit('toggleLike', props.post.id)
}

/**
 * =========================================================
 * Actions: Comment
 * =========================================================
 */
const handleSubmitComment = async () => {
    // ถ้าไม่มีข้อความ comment ไม่ให้ submit
    if (!commentForm.content) return

    try {
        const response = await axios.post(
            `${BASE_URL}/api/posts/${props.post.id}/add-comment`,
            commentForm,
            headersConfig(authStore.access_token)
        )

        toastStore.add({
            message: 'Comment added successfully',
            type: 'success'
        })

        // update comment ใน store
        commentStore.setComments(props.post.id, response.data.data)

        // fetch comment ใหม่เพื่อ sync
        commentStore.fetchComments(props.post.id)

        // reset input
        commentForm.content = ''
    } catch (error) {
        toastStore.add({
            message: 'Comment failed',
            type: 'error'
        })
    }
}

/**
 * =========================================================
 * Lifecycle
 * =========================================================
 */

onMounted(() => {
    // set ค่า like เริ่มต้นของ post
    likeStore.setLike(
        props.post.id,
        props.post.liked,
        props.post.likes_count
    )

    // ดึง comment ของ post
    commentStore.fetchComments(props.post.id)


})
</script>

<style scoped>
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in-up {
    animation: fadeInUp 0.4s ease-out forwards;
}

.fade-scale-enter-active,
.fade-scale-leave-active {
    transition: all 0.15s ease;
}

.fade-scale-enter-from {
    opacity: 0;
    transform: scale(0.95) translateY(-4px);
}

.fade-scale-leave-to {
    opacity: 0;
    transform: scale(0.95) translateY(-4px);
}
</style>
