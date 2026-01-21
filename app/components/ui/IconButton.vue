<script setup lang="ts">
defineProps<{
  active?: boolean
  color?: string
}>()
</script>

<template>
  <button class="p-2 rounded-full transition-colors duration-200 flex items-center gap-1.5 text-sm group"
    :class="active ? (color || 'text-red-500 bg-red-50') : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'">
    <slot />
  </button>
</template>
