<template>
    <div class="min-h-screen bg-slate-50/50">
        <NavBar />
        <AppLoading :visible="isLoadingProfile" fullscreen text="กำลังโหลดข้อมูลหน้าโปรไฟล์..." />
        <AppLoading :visible="isSavingProfileImage || isSavingProfileCover" fullscreen text="กำลังอัปโหลดรูป..." />
        <AppLoading :visible="isSavingBio" fullscreen text="กำลังบันทึก..." />
        <main class="max-w-5xl mx-auto px-0 md:px-4 pt-0 md:pt-4 pb-20">
            <!-- Profile Header Card -->
            <div
                class="bg-white border-x border-b md:border border-slate-100 md:rounded-2xl overflow-hidden shadow-sm mb-6">
                <!-- Cover Photo -->
                <div class="relative h-48 md:h-80 bg-slate-200 group">
                    <img :src="profileUser?.cover_photo_url" class="w-full h-full object-cover pointer-events-none" />
                    <div v-if="isOwner" class="absolute bottom-4 right-4 flex gap-2">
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
                            <button @click="openCoverFile"
                                class="bg-white/90 backdrop-blur hover:bg-white px-4 py-2 rounded-xl">
                                Edit Cover
                            </button>

                            <input type="file" ref="coverInput" @change="handleCoverUpload" accept="image/*"
                                class="sr-only" />
                        </label>


                    </div>
                </div>

                <!-- Profile Info -->
                <div class="px-6 pb-6 mt-5">
                    <div
                        class="relative flex flex-col md:flex-row items-center md:items-end -mt-6 md:-mt-10 mb-4 gap-6">
                        <!-- Profile Picture -->
                        <div class="relative group">
                            <div
                                class="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white bg-slate-100 overflow-hidden shadow-md">
                                <!-- Loading overlay -->
                                <div v-if="isLoadingProfile"
                                    class="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse z-10">
                                    <svg class="w-6 h-6 text-slate-400 animate-spin" xmlns="http://www.w3.org/2000/svg"
                                        fill="none" viewBox="0 0 24 24">
                                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
                                            stroke-width="4" />
                                        <path class="opacity-75" fill="currentColor"
                                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                                    </svg>
                                </div>

                                <img :src="profileUser?.avatar_image || 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png'"
                                    alt="Profile" class="w-full h-full object-cover" />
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
                            <h1 class="text-2xl font-extrabold text-slate-900">{{ profileUser?.name || 'User Name' }}
                            </h1>
                            <div class="flex items-center justify-center md:justify-start gap-2 mt-1">
                                <span class="text-slate-500 font-bold text-sm">@{{ profileUser?.username ||
                                    'username' }}</span>
                                <span class="text-slate-300">•</span>
                                <span class="text-slate-500 font-bold text-sm">{{ followStore.followings?.length || 0 }}
                                    Followings </span>

                                <span class="text-slate-500 font-bold text-sm">{{ followStore.followers?.length || 0
                                }} Followers</span>
                                <Button variant="secondary" size="md" @click="openFollowers"
                                    class="!rounded-xl shadow-sm mx-2 flex items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                        stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M18 18.72a9.094 9.094 0 00-9.21 0M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    FollowList
                                </Button>

                            </div>
                            <div class="flex -space-x-2 mt-3 justify-center md:justify-start">
                                <template v-for="followerImage in followStore.followers" :key="followerImage.id">
                                    <Avatar :src="followerImage.avatar_image" />
                                    <!-- <img :src="`https://i.pravatar.cc/100?u=${n + 20}`"
                                        class="w-8 h-8 rounded-full border-2 border-white ring-1 ring-slate-100" /> -->
                                </template>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div v-if="isOwner" class="flex gap-2 mt-2 md:mb-2">

                            <!-- Add to story Buttons -->
                            <!-- <Button variant="primary" size="md" class="!rounded-xl shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Add to Story
                            </Button> -->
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
                <div v-if="activeTab === 'Posts'" class="md:col-span-4 space-y-6">
                    <!-- Intro Card -->
                    <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                        <h2 class="text-xl font-extrabold text-slate-900 mb-4">Intro</h2>
                        <div class="space-y-4">
                            <p class="text-center text-slate-700 text-sm leading-relaxed">
                                {{ profileUser?.bio || 'No bio yet. Add one to tell people about yourself.' }}
                            </p>
                            <Button v-if="isOwner" @click="openBioEditor" variant="secondary" block size="sm"
                                class="!rounded-xl">Edit
                                Bio</Button>
                            <!-- Edit Details -->

                            <!-- <ul class="space-y-4 pt-2">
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
                            </ul> -->

                            <!-- <Button variant="secondary" block size="sm" class="!rounded-xl">Edit Details</Button> -->

                            <!-- Edit Details -->
                        </div>
                    </div>

                    <!-- Photos Card -->
                    <div class="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                        <div class="flex justify-between items-center mb-4">
                            <h2 class="text-xl font-extrabold text-slate-900">Photos</h2>
                            <button @click="activeTab = 'Photos'"
                                class="text-indigo-600 hover:text-indigo-700 transition-colors text-sm font-bold">See
                                All</button>
                        </div>
                        <div class="grid grid-cols-3 gap-2 rounded-xl overflow-hidden">
                            <div v-for="postImage in profileUser?.posts" :key="postImage.id"
                                class="aspect-square bg-slate-100">
                                <img :src="postImage.full_image_path"
                                    class="w-full h-full object-cover hover:opacity-90 transition-opacity cursor-pointer shadow-inner" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Feed Column -->
                <div :class="activeTab === 'Posts'
                    ? 'md:col-span-8'
                    : 'md:col-span-12'" class="space-y-6">
                    <div class="min-h-[200px]">
                        <div>
                            <div v-if="activeTab === 'Posts'">
                                <div class="bg-white border border-slate-100 rounded-xl p-4 mb-6 flex gap-4 shadow-sm">
                                    <Avatar :src="authStore.user.avatar || 'https://i.pravatar.cc/150'" />
                                    <div class="flex-1">
                                        <input v-model="contentPost" type="text" placeholder="What's on your mind?"
                                            class="w-full bg-slate-50 border-none rounded-full px-4 py-2.5 text-sm font-medium hover:bg-slate-100 transition-colors focus:ring-0 cursor-pointer">

                                        <!-- Image Preview -->
                                        <div v-if="postImagePreview"
                                            class="relative mt-3 rounded-xl overflow-hidden border border-slate-200">
                                            <img :src="postImagePreview" class="w-full max-h-[420px] object-cover" />

                                            <!-- Remove Button -->
                                            <button @click="removeImage"
                                                class="absolute top-2 right-2 bg-white/90 hover:bg-white text-slate-700 rounded-full p-1 shadow">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                    stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>

                                        <div class="flex items-center justify-between mt-3 px-2">
                                            <div class="flex items-center gap-4 text-slate-500">
                                                <button
                                                    class="flex items-center gap-1.5 hover:text-slate-900 transition-colors">

                                                    <label
                                                        class="cursor-pointer text-xs font-bold flex items-center gap-1.5">
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                                            viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
                                                            class="w-5 h-5">
                                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
                                                        </svg>

                                                        <span>Media</span>

                                                        <input name="imagePost_url" id="imagePost_url" type="file"
                                                            accept="image/*" class="sr-only"
                                                            @change="handleSelectImage" />
                                                    </label>

                                                </button>


                                            </div>
                                            <Button @click="submitPost" class="!py-1.5 !px-5">Post</Button>
                                        </div>
                                    </div>
                                </div>
                                <!-- Post List -->
                                <PostList v-for="post in profileUser?.posts" :key="post.id" :post="post" />
                                <div v-if="!profileUser?.posts?.length"
                                    class="text-center py-10 text-slate-400 font-medium">
                                    No posts yet.
                                </div>
                            </div>
                            <div v-else-if="activeTab === 'Photos'">
                                <div class="bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">

                                    <h2 class="text-xl font-extrabold text-slate-900 mb-4">
                                        Photos
                                    </h2>

                                    <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                        <div v-for="postPhotos in photoPosts" :key="postPhotos.id"
                                            class="relative aspect-square bg-slate-100 overflow-hidden rounded-lg cursor-pointer group">

                                            <img :src="postPhotos.full_image_path" class="w-full h-full object-cover
                           transition-transform duration-300
                           group-hover:scale-105
                           group-hover:opacity-90" />

                                            <!-- Hover Overlay -->
                                            <div class="absolute inset-0 bg-black/0
                           group-hover:bg-black/20
                           transition-colors">
                                            </div>
                                        </div>
                                    </div>

                                    <div v-if="!photoPosts.length" class="text-center py-10 text-slate-400 font-medium">
                                        No photos yet.
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>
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
        <!-- FollowList Preview Modal -->
        <Teleport to="body">
            <div v-if="isFollowModalOpen" class="fixed inset-0 z-[120] flex items-center justify-center p-4">
                <!-- Backdrop -->
                <div class="absolute inset-0 bg-black/50" @click="isFollowModalOpen = false"></div>

                <!-- Modal -->
                <div class="relative bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">
                    <!-- Header -->
                    <div class="border-b px-4 py-3 flex items-center justify-between">
                        <div class="flex gap-6 font-bold">
                            <button @click="followTab = 'followers'" :class="followTab === 'followers'
                                ? 'text-slate-900 border-b-2 border-slate-900'
                                : 'text-slate-400'" class="pb-2">
                                Followers
                            </button>
                            <button @click="followTab = 'followings'" :class="followTab === 'followings'
                                ? 'text-slate-900 border-b-2 border-slate-900'
                                : 'text-slate-400'" class="pb-2">
                                Following
                            </button>
                        </div>

                        <button @click="isFollowModalOpen = false" class="text-slate-400 hover:text-slate-700">
                            ✕
                        </button>
                    </div>

                    <!-- List -->
                    <div class="max-h-[420px] overflow-y-auto">
                        <template v-if="followTab === 'followers'">
                            <FollowItem v-for="user in followStore.followers" :key="user.id" :user="user" />
                        </template>

                        <template v-else>
                            <FollowItem v-for="user in followStore.followings" :key="user.id" :user="user" />
                        </template>

                        <div v-if="!(profileUser?.[followTab]?.length)"
                            class="py-10 text-center text-slate-400 font-medium">
                            No users found
                        </div>
                    </div>
                </div>
            </div>
        </Teleport>

    </div>
</template>
<script setup lang="ts">
/**
 * =========================================================
 * Imports: Vue Core
 * =========================================================
 */
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

/**
 * =========================================================
 * Imports: Stores (Pinia)
 * =========================================================
 */
import { useAuthStore } from '~/stores/useAuthStore'
import { useToastStore } from '~/stores/useToastStore'
import { useFeedStore } from '~/stores/useFeedStore'
import { useFollowStore } from '~/stores/useFollowStore'

/**
 * =========================================================
 * Imports: API & Utils
 * =========================================================
 */
import axios from 'axios'
import { BASE_URL, headersConfig } from '~/config/apiConfig'

/**
 * =========================================================
 * Imports: Components (UI / Layout)
 * =========================================================
 */
import NavBar from '~/components/layout/NavBar.vue'
import Avatar from '~/components/ui/Avatar.vue'
import Button from '~/components/ui/Button.vue'
import PostList from './PostList.vue'
import AppLoading from '~/components/ui/AppLoading.vue'

/**
 * =========================================================
 * Store Instances
 * =========================================================
 */
// store ผู้ใช้ที่ login
const authStore = useAuthStore()

// store toast แจ้งเตือน
const toastStore = useToastStore()

// store feed / post
const feedStore = useFeedStore()

// store follow / follower
const followStore = useFollowStore()

/**
 * =========================================================
 * Router
 * =========================================================
 */
const route = useRoute()

/**
 * =========================================================
 * Refs: DOM / Input
 * =========================================================
 */
// input file สำหรับ upload cover
const coverInput = ref<HTMLInputElement | null>(null)

// trigger ให้เปิด file dialog
const openCoverFile = () => {
    coverInput.value?.click()
}

/**
 * =========================================================
 * State: Create Post
 * =========================================================
 */
// content ของ post
const contentPost = ref<string>('')

// preview รูป post
const postImagePreview = ref<string | null>(null)

// file รูป post จริง
const postImageFile = ref<File | null>(null)

/**
 * =========================================================
 * State: Follow Modal
 * =========================================================
 */
const isFollowModalOpen = ref(false)

// tab ของ modal (followers / followings)
const followTab = ref<'followers' | 'followings'>('followers')

// เปิด modal followers
const openFollowers = () => {
    followTab.value = 'followers'
    isFollowModalOpen.value = true
}

// เปิด modal followings
const openFollowings = () => {
    followTab.value = 'followings'
    isFollowModalOpen.value = true
}

const showSidebar = ref(false)
const showCreatePost = ref(false)

const photoPosts = computed(() => {
    if (!profileUser.value?.posts) return []

    return profileUser.value.posts.filter(
        (post: any) => post.full_image_path
    )
})

/**
 * =========================================================
 * Action: Submit Post
 * =========================================================
 */
const submitPost = async () => {
    try {
        const formData = new FormData()
        formData.append('content', contentPost.value)

        // แนบรูปถ้ามี
        if (postImageFile.value) {
            formData.append('imagePost_url', postImageFile.value)
        }

        // ส่ง post
        const res = await axios.post(
            `${BASE_URL}/api/post/postByuser`,
            formData,
            headersConfig(authStore.access_token, 'multipart/form-data')
        )

        // reset form
        contentPost.value = ''
        postImageFile.value = null
        postImagePreview.value = null

        // reload profile เพื่อดึง post ใหม่
        await fetchProfileUser()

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
 * Action: Select / Remove Post Image
 * =========================================================
 */
const handleSelectImage = (event: Event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (!file) return

    postImageFile.value = file
    postImagePreview.value = URL.createObjectURL(file)
}

const removeImage = () => {
    postImageFile.value = null
    postImagePreview.value = null
}

/**
 * =========================================================
 * Profile User (From URL)
 * =========================================================
 */
// name จาก route param
const name = computed(() => route.params.name as string)

// ข้อมูล profile ที่กำลังดู
const profileUser = ref<any>(null)

// loading state
const isLoadingProfile = ref(false)

// เช็คว่าเป็นเจ้าของ profile ไหม
const isOwner = computed(() => {
    return authStore.user?.id === profileUser.value?.id
})

/**
 * =========================================================
 * Action: Fetch Profile User
 * =========================================================
 */
const fetchProfileUser = async () => {
    try {
        isLoadingProfile.value = true

        const res = await axios.get(
            `${BASE_URL}/api/users/${name.value}`,
            headersConfig(authStore.access_token)
        )
        console.log('profileUser', res.data.user)
        profileUser.value = res.data.user
    } catch (error) {
        console.error(error)
    } finally {
        isLoadingProfile.value = false
    }
}

/**
 * =========================================================
 * State: Cover & Profile Image (Current)
 * =========================================================
 */
// cover ปัจจุบัน
const coverImage = ref('https://picsum.photos/1200/400?grayscale')

// avatar ปัจจุบัน
const profileImage = ref(
    authStore.user?.avatar || 'https://i.pravatar.cc/300'
)

/**
 * =========================================================
 * State: Tabs
 * =========================================================
 */
const activeTab = ref('Posts')
const tabs = ['Posts', 'Photos',]
// const tabs = ['Posts', 'About', 'Friends', 'Photos', 'Videos', 'More']

/**
 * =========================================================
 * State: Image Upload (Pending / Preview)
 * =========================================================
 */
const pendingCoverImage = ref<string | undefined>(undefined)
const pendingProfileImage = ref<string | undefined>(undefined)

const pendingProfileFile = ref<File | null>(null)
const pendingCoverImageFile = ref<File | null>(null)

// modal preview
const isCoverEditing = ref(false)
const isProfileEditing = ref(false)
const isSavingProfileImage = ref(false)
const isSavingProfileCover = ref(false)
/**
 * =========================================================
 * State: Bio Edit
 * =========================================================
 */
const isBioEditing = ref(false)
const isSavingBio = ref(false)

// form bio
const bioForm = ref(authStore.user?.bio || '')

/**
 * =========================================================
 * Bio Actions
 * =========================================================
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

        // ✅ update profile page ทันที
        if (profileUser.value) {
            profileUser.value.bio = response.data.user.bio
        }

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
 * =========================================================
 * Cover Upload Flow
 * =========================================================
 */
const handleCoverUpload = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (!target.files || !target.files[0]) return

    const file = target.files[0]
    pendingCoverImageFile.value = file

    const reader = new FileReader()
    reader.onload = (e) => {
        pendingCoverImage.value = e.target?.result as string
        isCoverEditing.value = true
    }

    reader.readAsDataURL(file)
    target.value = ''
}

const saveCover = async () => {
    if (!pendingCoverImage.value) return

    try {
        isSavingProfileCover.value = true
        const formData = new FormData()
        formData.append('cover_photo', pendingCoverImageFile.value || '')

        const response = await axios.post(
            `${BASE_URL}/api/user/update-cover-image`,
            formData,
            {
                headers: {
                    Authorization: `Bearer ${authStore.access_token}`,
                    'Content-Type': 'multipart/form-data',
                },
            }
        )

        const newCover = response.data.user.cover_photo

        authStore.setUser({
            ...authStore.user,
            cover_photo: newCover
        })

        if (profileUser.value) {
            profileUser.value.cover_photo_url = newCover
        }

        pendingCoverImageFile.value = null
        pendingCoverImage.value = undefined
        isCoverEditing.value = false

        toastStore.add({
            message: response.data.msg,
            type: 'success',
        })

        isSavingProfileCover.value = false
    } catch (error) {
        toastStore.add({
            message: 'Profile upload failed',
            type: 'error',
        })
    } finally {
        isSavingProfileCover.value = false
    }
}

const cancelCover = () => {
    pendingCoverImage.value = undefined
    isCoverEditing.value = false
}

/**
 * =========================================================
 * Profile Upload Flow
 * =========================================================
 */
const handleProfileUpload = (event: Event) => {
    const target = event.target as HTMLInputElement
    if (!target.files || !target.files[0]) return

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

const saveProfile = async () => {
    if (!pendingProfileFile.value) return

    try {
        isSavingProfileImage.value = true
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

        const newAvatar = response.data.user.avatar

        // ✅ update auth store
        authStore.setUser({
            ...authStore.user,
            avatar: newAvatar,
        })

        // ✅ update profile page ทันที
        if (profileUser.value) {
            profileUser.value.avatar_image = newAvatar
        }

        pendingProfileFile.value = null
        pendingProfileImage.value = undefined
        isProfileEditing.value = false

        toastStore.add({
            message: response.data.msg,
            type: 'success',
        })
    } catch (error) {
        toastStore.add({
            message: 'Profile upload failed',
            type: 'error',
        })
    } finally {
        isSavingProfileImage.value = false
    }
}

const cancelProfile = () => {
    pendingProfileImage.value = undefined
    isProfileEditing.value = false
}

/**
 * =========================================================
 * Utility
 * =========================================================
 */
const cancelAllEdits = () => {
    cancelCover()
    cancelProfile()
}

/**
 * =========================================================
 * Page Meta
 * =========================================================
 */
definePageMeta({
    middleware: 'auth'
})

/**
 * =========================================================
 * Lifecycle
 * =========================================================
 */
onMounted(() => {
    authStore.fetchPostsByUser(
        authStore.user.id,
        authStore.access_token
    )
    fetchProfileUser()
    followStore.fetchFollowings()
    followStore.fetchFollowers()

})

// reload profile เมื่อเปลี่ยน username ใน URL
watch(name, fetchProfileUser)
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
