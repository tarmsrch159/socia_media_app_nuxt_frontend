<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost'
  block?: boolean
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <button
    class="px-4 py-2 rounded-full font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm"
    :class="{
      'bg-slate-900 text-white hover:bg-slate-800': !variant || variant === 'primary',
      'bg-slate-100 text-slate-700 hover:bg-slate-200': variant === 'secondary',
      'text-slate-500 hover:text-slate-900 hover:bg-slate-50': variant === 'ghost',
      'w-full': block,
      'px-3 py-1.5 text-xs': size === 'sm',
      'px-4 py-2 text-sm': !size || size === 'md',
      'px-6 py-3 text-base': size === 'lg'
    }">
    <slot />
  </button>
</template>
