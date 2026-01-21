<template>
    <Card v-if="postByid" class="animate-fade-in-up max-w-3xl mx-auto">
        <!-- Header -->
        <div class="p-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <Avatar :src="postByid.user.avatar_image" />
                <div>
                    <h3 class="font-bold text-slate-900 text-[15px]">
                        {{ postByid.user.name }}
                    </h3>
                    <p class="text-slate-500 text-sm">
                        {{ postByid.created_time }}
                    </p>
                </div>
            </div>
        </div>

        <!-- Content -->
        <div class="px-4 pb-2">
            <p class="text-slate-800 whitespace-pre-line leading-relaxed">
                {{ postByid.content }}
            </p>
        </div>

        <div v-if="postByid.full_image_path" class="mt-2">
            <img :src="postByid.full_image_path" class="w-full max-h-[600px] object-cover" />
        </div>

        <!-- Actions -->
        <div class="p-3 border-t border-slate-50 flex items-center justify-between mt-2">
            <div class="flex items-center gap-1">
                <IconButton :disabled="!isAuthenticated" :active="likeStore.likes[postByid.id]"
                    @click="toggle(postByid.id)" color="text-pink-500 bg-pink-50">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        :fill="likeStore.likes[postByid.id] ? 'currentColor' : 'none'" viewBox="0 0 24 24"
                        stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                    <span v-if="likeStore.counts[postByid.id] > 0" class="text-xs font-semibold">


                        {{ likeStore.counts[postByid.id] ?? postByid.likes_count }}
                    </span>
                </IconButton>

                <IconButton>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                        stroke="currentColor" class="w-6 h-6">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                    </svg>
                    <span v-if="commentStore.comments[postByid.id]?.length > 0" class="text-xs font-semibold">
                        {{ commentStore.comments[postByid.id]?.length }}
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
            <div class="space-y-3"
                v-if="commentStore.comments[postByid.id] && commentStore.comments[postByid.id].length > 0">
                <div v-for="comment in commentStore.comments[postByid.id]" :key="comment.id" class="flex gap-3 group">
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
    </Card>
</template>

<script setup lang="ts">
/**
 * Import stores และ component ที่ใช้
 */
import { useAuthStore } from '~/stores/useAuthStore';
import { useLikeStore } from '~/stores/useLikeStore';
import { useCommentStore } from '~/stores/useCommentStore';
import { useToastStore } from '~/stores/useToastStore';
import { onMounted, reactive, watch } from 'vue';
import Card from '../ui/Card.vue';
import IconButton from '../ui/IconButton.vue';
import Avatar from '../ui/Avatar.vue';
import axios from 'axios';
import { BASE_URL, headersConfig } from '~/config/apiConfig';

/**
 * Stores
 */
const authStore = useAuthStore();
const likeStore = useLikeStore();
const commentStore = useCommentStore();
const toastStore = useToastStore();

/**
 * Props รับค่าจาก parent component
 * - postByid: ข้อมูลโพสต์ที่จะโชว์
 * - currentUser: ข้อมูลผู้ใช้งานปัจจุบัน
 * - isAuthenticated: ตรวจว่าผู้ใช้ login หรือยัง
 */
const props = defineProps<{
  postByid: any;
  currentUser: any;
  isAuthenticated: boolean;
}>();

/**
 * ฟอร์มสำหรับเขียนคอมเมนต์
 */
const commentForm = reactive({
  user_id: authStore.user.id, // user ปัจจุบัน
  content: '', // ข้อความคอมเมนต์
});

/**
 * ฟังก์ชันส่งคอมเมนต์ไปยัง backend
 */
const handleSubmitComment = async () => {
  if (!commentForm.content) return; // ถ้าไม่มีข้อความให้ return

  try {
    // ส่ง POST ไปยัง API เพิ่มคอมเมนต์
    const response = await axios.post(
      `${BASE_URL}/api/posts/${props.postByid.id}/add-comment`,
      commentForm,
      headersConfig(authStore.access_token)
    );

    // แสดง toast success
    toastStore.add({
      message: 'Comment added successfully',
      type: 'success',
    });

    // อัปเดต comment store ด้วยข้อมูลใหม่จาก backend
    commentStore.setComments(props.postByid.id, response.data.data);
    commentStore.fetchComments(props.postByid.id); // รีเฟรช comment list
    commentForm.content = ''; // ล้างฟิลด์หลังส่งคอมเมนต์

  } catch (error) {
    // ถ้ามี error แสดง toast error
    toastStore.add({
      message: 'Comment failed',
      type: 'error',
    });
  }
};

/**
 * ฟังก์ชัน toggle ไลก์ของโพสต์
 */
const toggle = (postId: number) => {
  likeStore.toggleLike(postId); // เรียก action ใน store
};

/**
 * Watcher สำหรับ props.postByid
 * - เมื่อโพสต์ถูกส่งเข้ามาหรือมีการอัปเดต
 * - จะตั้งค่า likes และดึง comments จาก store
 */
watch(
  () => props.postByid,
  (post) => {
    if (!post) return;

    // ตั้งค่าข้อมูล like ใน store
    likeStore.setLike(post.id, post.liked, post.likes_count);

    // ดึง comment ของโพสต์นี้
    commentStore.fetchComments(post.id);

    // Debug: แสดงข้อมูล liked และ likes_count
    console.log('LIKE DATA:', {
      liked: post.liked,
      likes_count: post.likes_count,
    });
  },
  { immediate: true } // เรียกทันทีเมื่อ component ถูก mount
);
</script>
