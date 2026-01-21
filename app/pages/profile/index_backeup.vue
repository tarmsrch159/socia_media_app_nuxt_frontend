<template>
    <div class="min-h-screen bg-slate-50/50">
        <NavBar />

        <main class="max-w-5xl mx-auto px-0 md:px-4 pt-0 md:pt-4 pb-20">
            <!-- Profile Header Card -->
            <div
                class="bg-white border-x border-b md:border border-slate-100 md:rounded-2xl overflow-hidden shadow-sm mb-6">
                <!-- Cover Photo -->
                <div class="relative h-48 md:h-80 bg-slate-200 group">
                    <img :src="coverImage" alt="Cover" class="w-full h-full object-cover" />
                    <div class="absolute bottom-4 right-4 flex gap-2">
                        <!-- Default Edit Button -->
                        <label
                            class="bg-white/90 backdrop-blur hover:bg-white text-slate-900 px-4 py-2 rounded-xl shadow-sm cursor-pointer flex items-center gap-2 font-bold transition-all text-xs border border-white/20">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                stroke="currentColor" class="w-4 h-4">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                            </svg>
                            <span>Edit Cover</span>

                            <input type="file" class="hidden" @change="handleCoverUpload" accept="image/*" />
                        </label>
                    </div>
                </div>

                <!-- Profile Info -->
                <div class="px-6 pb-6 mt-5">
                    <div
                        class="relative flex flex-col md:flex-row items-center md:items-end -mt-12 md:-mt-16 mb-4 gap-6">
                        <!-- Profile Picture -->
                        <div class="relative group">
                            <div
                                class="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white bg-slate-100 overflow-hidden shadow-md">
                                <img :src="profileImage" alt="Profile" class="w-full h-full object-cover" />
                            </div>

                            <!-- Profile Actions Overlay toggle -->
                            <label
                                class="absolute bottom-2 right-2 bg-slate-900 hover:bg-slate-800 text-white p-2 rounded-full shadow-lg cursor-pointer transition-transform hover:scale-110 border-2 border-white">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                                </svg>
                                <input name="avatar" id="avatar" type="file" class="hidden"
                                    @change="handleProfileUpload" accept="image/*" />

                            </label>
                        </div>

                        <!-- Name and Friends -->
                        <div class="flex-1 text-center md:text-left pt-2 pb-2">
                            <h1 class="text-2xl font-extrabold text-slate-900">{{ authStore.user?.name || 'User Name' }}
                            </h1>
                            <div class="flex items-center justify-center md:justify-start gap-2 mt-1">
                                <span class="text-slate-500 font-bold text-sm">@{{ authStore.user?.username ||
                                    'username' }}</span>
                                <span class="text-slate-300">•</span>
                                <span class="text-slate-500 font-bold text-sm">1.2K Friends</span>
                            </div>
                            <div class="flex -space-x-2 mt-3 justify-center md:justify-start">
                                <template v-for="n in 6" :key="n">
                                    <img :src="`https://i.pravatar.cc/100?u=${n + 20}`"
                                        class="w-8 h-8 rounded-full border-2 border-white ring-1 ring-slate-100" />
                                </template>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="flex gap-2 mt-2 md:mb-2">
                            <Button variant="primary" size="md" class="!rounded-xl shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Add to Story
                            </Button>
                            <Button variant="secondary" size="md" class="!rounded-xl shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                                </svg>
                                Edit Profile
                            </Button>
                        </div>
                    </div>

                    <div class="h-px bg-slate-100 my-4"></div>

                    <!-- Tab Navigation -->
                    <div class="flex gap-4 overflow-x-auto scrollbar-hide pt-1">
                        <button v-for="tab in tabs" :key="tab" @click="activeTab = tab"
                            class="px-3 py-3 font-bold text-[15px] transition-all relative whitespace-nowrap"
                            :class="activeTab === tab ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'">
                            {{ tab }}
                            <div v-if="activeTab === tab"
                                class="absolute bottom-0 left-0 right-0 h-1 bg-slate-900 rounded-t-full"></div>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Main Content Grid -->
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
                <!-- Sidebar Column -->
                <div class="md:col-span-4 space-y-6">
                    <!-- Intro Card -->
                    <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                        <h2 class="text-xl font-extrabold text-slate-900 mb-4">Intro</h2>
                        <div class="space-y-4">
                            <p class="text-center text-slate-700 text-sm leading-relaxed">
                                {{ authStore.user?.bio || 'No bio yet. Add one to tell people about yourself.' }}
                            </p>
                            <Button @click="openBioEditor" variant="secondary" block size="sm" class="!rounded-xl">Edit
                                Bio</Button>

                            <ul class="space-y-4 pt-2">
                                <li class="flex items-center gap-3 text-slate-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M20.25 14.15v4.25c0 1.052-.882 1.93-1.938 1.93H5.687c-1.056 0-1.937-.878-1.937-1.93v-4.25m16.5 0a2.25 2.25 0 00-1.883-2.25l-1.352-.167m1.455 3.33a2.25 2.25 0 01-1.353-1.052l-1.405-2.25a2.25 2.25 0 011.353-1.05l-1.405-2.25M17.25 4.5l-3.375 6.75-3.375-6.75M9 7.5l-3.375 6.75" />
                                    </svg>
                                    <span class="text-sm">Works at <span class="font-bold text-slate-900">Software
                                            Company</span></span>
                                </li>
                                <li class="flex items-center gap-3 text-slate-600">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="1.5" stroke="currentColor" class="w-5 h-5 text-slate-400">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M4.26 10.174L10.74 3.692a1.25 1.25 0 011.758 0l6.478 6.482a1.25 1.25 0 010 1.758l-6.478 6.48a1.25 1.25 0 01-1.758 0l-6.48-6.48a1.25 1.25 0 010-1.758z" />
                                    </svg>
                                    <span class="text-sm">Studied at <span class="font-bold text-slate-900">Tech
                                            University</span></span>
                                </li>
                            </ul>

                            <Button variant="secondary" block size="sm" class="!rounded-xl">Edit Details</Button>
                        </div>
                    </div>

                    <!-- Photos Card -->
                    <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                        <div class="flex justify-between items-center mb-4">
                            <h2 class="text-xl font-extrabold text-slate-900">Photos</h2>
                            <button
                                class="text-indigo-600 hover:text-indigo-700 transition-colors text-sm font-bold">See
                                All</button>
                        </div>
                        <div class="grid grid-cols-3 gap-2 rounded-xl overflow-hidden">
                            <div v-for="n in 9" :key="n" class="aspect-square bg-slate-100">
                                <img :src="`https://picsum.photos/400/400?random=${n + 50}`"
                                    class="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer shadow-inner" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Feed Column -->
                <div class="md:col-span-8 space-y-6">
                    <!-- Create Post Mockup -->
                    <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                        <div class="flex gap-4 items-center">
                            <Avatar :src="profileImage" size="md" />
                            <button
                                class="flex-1 text-left bg-slate-50 hover:bg-slate-100 px-5 py-3 rounded-2xl text-slate-500 font-medium transition-colors border border-slate-100">
                                What's on your mind, {{ authStore.user?.name?.split(' ')[0] }}?
                            </button>
                        </div>
                        <div class="h-px bg-slate-100 my-4"></div>
                        <div class="flex justify-between px-2">
                            <button
                                class="flex items-center gap-2 hover:bg-slate-50 px-4 py-2 rounded-xl transition-colors text-slate-600 font-bold text-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="w-5 h-5 text-rose-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                                </svg>
                                Photos
                            </button>
                            <button
                                class="flex items-center gap-2 hover:bg-slate-50 px-4 py-2 rounded-xl transition-colors text-slate-600 font-bold text-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="w-5 h-5 text-blue-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                </svg>
                                People
                            </button>
                            <button
                                class="flex items-center gap-2 hover:bg-slate-50 px-4 py-2 rounded-xl transition-colors text-slate-600 font-bold text-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                    stroke="currentColor" class="w-5 h-5 text-amber-500">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                                </svg>
                                Feeling
                            </button>
                        </div>
                    </div>
                    <div v-if="authStore.isLoading">Loading...</div>
                    <!-- Feed Posts -->
                    <PostList v-for="post in authStore.posts" :key="post.id" :post="post" />
                </div>
            </div>
        </main>

        <!-- Image Preview Modal -->
        <Teleport to="body">
            <div v-if="isProfileEditing || isCoverEditing"
                class="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <!-- Backdrop -->
                <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" @click="cancelAllEdits"></div>

                <!-- Modal Content -->
                <div
                    class="relative bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                    <div
                        class="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between bg-white relative z-10">
                        <h3 class="text-xl font-bold text-slate-900">
                            Preview {{ isProfileEditing ? 'Profile Picture' : 'Cover Photo' }}
                        </h3>
                        <button @click="cancelAllEdits"
                            class="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                                stroke="currentColor" class="w-6 h-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div class="p-6 md:p-10 bg-slate-50 flex justify-center items-center min-h-[300px]">
                        <div :class="isProfileEditing ? 'w-48 h-48 md:w-64 md:h-64 rounded-full' : 'w-full aspect-[2.5/1] rounded-xl'"
                            class="overflow-hidden border-4 border-white shadow-xl bg-white transition-all transform hover:scale-[1.02]">
                            <img :src="isProfileEditing ? pendingProfileImage : pendingCoverImage"
                                class="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div class="p-4 md:p-6 border-t border-slate-100 flex justify-end gap-3 bg-white">
                        <Button variant="secondary" @click="cancelAllEdits"
                            class="px-6 font-bold !rounded-xl">Cancel</Button>
                        <Button variant="primary" @click="isProfileEditing ? saveProfile() : saveCover()"
                            class="px-6 font-bold shadow-lg !rounded-xl">
                            Save Changes
                        </Button>
                    </div>
                </div>
            </div>
        </Teleport>
        <!-- Bio Preview Modal -->
        <Teleport to="body">
            <div v-if="isBioEditing" class="fixed inset-0 z-[110] flex items-center justify-center p-4">
                <!-- Backdrop -->
                <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" @click="cancelBioEdit"></div>

                <!-- Modal -->
                <div class="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden
             animate-in fade-in zoom-in duration-300">
                    <!-- Header -->
                    <div class="p-5 border-b border-slate-100 flex items-center justify-between">
                        <h3 class="text-xl font-extrabold text-slate-900">
                            Edit Bio
                        </h3>
                        <button @click="cancelBioEdit"
                            class="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition">
                            ✕
                        </button>
                    </div>

                    <!-- Content -->
                    <div class="p-6 bg-slate-50">
                        <textarea v-model="bioForm" rows="4" maxlength="160"
                            placeholder="Tell people a little about yourself..." class="w-full resize-none rounded-xl border border-slate-200 bg-white
                 px-4 py-3 text-sm text-slate-800 font-medium
                 focus:outline-none focus:ring-2 focus:ring-slate-200"></textarea>

                        <div class="text-right text-xs text-slate-400 mt-2">
                            {{ bioForm.length }} / 160
                        </div>
                    </div>

                    <!-- Footer -->
                    <div class="p-5 border-t border-slate-100 flex justify-end gap-3 bg-white">
                        <Button variant="secondary" class="!rounded-xl px-6 font-bold" @click="cancelBioEdit">
                            Cancel
                        </Button>
                        <Button variant="primary" class="!rounded-xl px-6 font-bold shadow-lg" @click="saveBio"
                            :disabled="isSavingBio">
                            Save
                        </Button>
                    </div>
                </div>
            </div>
        </Teleport>

    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '~/stores/useAuthStore';
import { useToastStore } from '~/stores/useToastStore';
import axios from 'axios';
import { BASE_URL, headersConfig } from '~/config/apiConfig';
import { useFeedStore } from '~/stores/useFeedStore';
import { onMounted } from 'vue';


const feedStore = useFeedStore();

// Layout & UI Components
import NavBar from '~/components/layout/NavBar.vue';
import Avatar from '~/components/ui/Avatar.vue';
import Button from '~/components/ui/Button.vue';
import PostList from './PostList.vue';


onMounted(() => {
    authStore.fetchPostsByUser(
        authStore.user.id,
        authStore.access_token
    )
})

/**
 * =========================
 * Stores
 * =========================
 */
// เก็บข้อมูลผู้ใช้ที่ login อยู่ (เช่น name, avatar, bio)
const authStore = useAuthStore();

// ใช้แสดง toast แจ้งเตือน (success / error)
const toastStore = useToastStore();

/**
 * =========================
 * State: Profile & Cover
 * =========================
 */

// รูป cover ปัจจุบัน (แสดงบนหน้า profile)
const coverImage = ref('https://picsum.photos/1200/400?grayscale');

// รูป profile ปัจจุบัน
// ถ้ามี avatar จาก user ใช้ avatar
// ถ้าไม่มี ใช้รูป placeholder
const profileImage = ref(
    authStore.user?.avatar || 'https://i.pravatar.cc/300'
);

/**
 * =========================
 * State: Tabs
 * =========================
 */
const activeTab = ref('Posts');
const tabs = ['Posts', 'About', 'Friends', 'Photos', 'Videos', 'More'];

/**
 * =========================
 * State: Image Upload / Preview
 * =========================
 */

// รูป cover ที่เลือกใหม่ (ยังไม่ save)
const pendingCoverImage = ref<string | undefined>(undefined);

// รูป profile ที่เลือกใหม่ (ยังไม่ save)
const pendingProfileImage = ref<string | undefined>(undefined);

const pendingProfileFile = ref<File | null>(null)


// ใช้ควบคุม modal preview
const isCoverEditing = ref(false);
const isProfileEditing = ref(false);

/**
 * =========================
 * Edit Bio State
 * =========================
 */
const isBioEditing = ref(false)
const isSavingBio = ref(false)

// ใช้ค่าปัจจุบันจาก user
const bioForm = ref(authStore.user?.bio || '')

/**
 * =========================
 * Bio Actions
 * =========================
 */
const openBioEditor = () => {
    bioForm.value = authStore.user?.bio || ''
    isBioEditing.value = true
}

const cancelBioEdit = () => {
    isBioEditing.value = false
}

const saveBio = async () => {
    if (isSavingBio.value) return

    try {
        isSavingBio.value = true

        const response = await axios.put(
            `${BASE_URL}/api/user/update-profile`,
            { bio: bioForm.value },
            headersConfig(authStore.access_token)
        )

        // update auth store
        authStore.setUser({
            ...authStore.user,
            bio: response.data.user.bio,
        })

        toastStore.add({
            message: 'Bio updated successfully',
            type: 'success',
        })

        isBioEditing.value = false
    } catch (error) {
        toastStore.add({
            message: 'Failed to update bio',
            type: 'error',
        })
    } finally {
        isSavingBio.value = false
    }
}

/**
 * =========================
 * Cover Upload Flow
 * =========================
 */

// เมื่อเลือกไฟล์ cover ใหม่
const handleCoverUpload = (event: Event) => {
    const target = event.target as HTMLInputElement;

    // ตรวจว่ามีไฟล์จริง
    if (target.files && target.files[0]) {
        const reader = new FileReader();

        // เมื่ออ่านไฟล์เสร็จ
        reader.onload = (e) => {
            // เก็บรูปไว้ preview
            pendingCoverImage.value = e.target?.result as string;

            // เปิด modal preview
            isCoverEditing.value = true;
        };

        // อ่านไฟล์เป็น base64
        reader.readAsDataURL(target.files[0]);
        // ⭐ สำคัญมาก: reset input เพื่อให้เลือกไฟล์เดิมซ้ำได้
        target.value = '';
    }
};

// กด Save cover
const saveCover = () => {
    if (pendingCoverImage.value) {
        // อัปเดตรูป cover บนหน้า
        coverImage.value = pendingCoverImage.value;

        // reset state
        pendingCoverImage.value = undefined;
        isCoverEditing.value = false;

        // แจ้งเตือน
        toastStore.add({
            message: 'Cover photo updated successfully',
            type: 'success'
        });

        // ❗ จุดนี้ควรเรียก API เพื่อบันทึกลง backend
    }
};

// ยกเลิกการแก้ไข cover
const cancelCover = () => {
    pendingCoverImage.value = undefined;
    isCoverEditing.value = false;
};

/**
 * =========================
 * Profile Upload Flow
 * =========================
 */

// เมื่อเลือกไฟล์ profile ใหม่
const handleProfileUpload = (event: Event) => {
    const target = event.target as HTMLInputElement

    if (target.files && target.files[0]) {
        const file = target.files[0]
        pendingProfileFile.value = file

        const reader = new FileReader()
        reader.onload = (e) => {
            pendingProfileImage.value = e.target?.result as string
            isProfileEditing.value = true
        }
        reader.readAsDataURL(file)

        target.value = ''
    }
}

const saveProfile = async () => {
    if (!pendingProfileFile.value) return

    try {
        const formData = new FormData()
        formData.append('avatar', pendingProfileFile.value)

        const response = await axios.post(
            `${BASE_URL}/api/user/update-image`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${authStore.access_token}`,
                    'Content-Type': 'multipart/form-data',
                },
            }
        )

        // Update local display
        profileImage.value = response.data.user.avatar

        // Update authStore
        authStore.setUser({
            ...authStore.user,
            avatar: response.data.user.avatar
        })

        pendingProfileFile.value = null
        pendingProfileImage.value = undefined
        isProfileEditing.value = false

        toastStore.add({
            message: response.data.msg,
            type: 'success',
        })
    } catch (error) {
        console.error(error)
        toastStore.add({
            message: 'Profile upload failed',
            type: 'error',
        })
    }
}

// ยกเลิกการแก้ไข profile
const cancelProfile = () => {
    pendingProfileImage.value = undefined;
    isProfileEditing.value = false;
};

/**
 * =========================
 * Utility
 * =========================
 */

// ยกเลิกการแก้ไขทั้งหมด (cover + profile)
const cancelAllEdits = () => {
    cancelCover();
    cancelProfile();
};

/**
 * =========================
 * Page Meta
 * =========================
 */

// หน้า profile ต้อง login ก่อน
definePageMeta({
    middleware: 'auth'
});
</script>


<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

/* Glassmorphism subtle effect for cover button */
.backdrop-blur {
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
}
</style>
