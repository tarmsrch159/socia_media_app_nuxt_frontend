<script setup lang="ts">
defineProps<{
  src: string | null
  alt?: string
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <img 
    :src="src || 'https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png'" 
    :alt="alt || 'User avatar'"
    class="rounded-full object-cover border border-slate-100 bg-slate-200"
    :class="{
      'w-8 h-8': size === 'sm',
      'w-10 h-10': !size || size === 'md',
      'w-14 h-14': size === 'lg'
    }"
  />
</template>
