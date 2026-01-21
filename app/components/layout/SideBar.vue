<script setup lang="ts">
import Button from '../ui/Button.vue'
import { useAuthStore } from '~/stores/useAuthStore';

const authStore = useAuthStore();

const menuItems = [
    {
        label: 'Home',
        to: '/',
        icon: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
    },
    // {
    //     label: 'Explore',
    //     to: '/explore',
    //     icon: 'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z',
    // },
    // {
    //     label: 'Notifications',
    //     to: '/notifications',
    //     icon: 'M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0',
    // },
    // {
    //     label: 'Bookmarks',
    //     to: '/bookmarks',
    //     icon: 'M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z',
    // },
    // {
    //     label: 'Profile',
    //     to: `/profile/${authStore.user.name}`, // ✅ ตรงนี้
    //     icon: 'M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z',
    // },
]
</script>

<template>
    <aside class="sticky top-20 hidden md:flex flex-col gap-2 w-64 h-[calc(100vh-6rem)]">
        <nav class="space-y-1">
            <NuxtLink v-for="item in menuItems" :key="item.label" :to="item.to"
                class="flex items-center gap-4 px-4 py-3 rounded-xl transition-colors font-medium text-[15px]" :class="[
                    $route.path === item.to
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100'
                ]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                    stroke="currentColor" class="w-6 h-6">
                    <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
                </svg>

                {{ item.label }}
            </NuxtLink>

        </nav>

        <!-- <div class="mt-auto">
            <div class="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                <h4 class="font-bold text-indigo-900 text-sm mb-1">Premium</h4>
                <p class="text-xs text-indigo-700 mb-3">Unlock exclusive features today.</p>
                <Button variant="primary" block
                    class="!py-1.5 !text-xs bg-indigo-600 hover:bg-indigo-700">Upgrade</Button>
            </div>
        </div> -->
    </aside>
</template>
