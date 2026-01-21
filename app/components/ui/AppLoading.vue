<template>
  <Teleport to="body">
    <div v-if="visible" :class="wrapperClass">
      <div class="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">

        <!-- Spinner -->
        <div class="relative h-12 w-12">
          <div class="h-12 w-12 animate-spin rounded-full border-4 border-slate-800 border-t-transparent"></div>
        </div>

        <!-- Text -->
        <p class="text-center text-sm font-medium text-slate-600">
          {{ text }}
        </p>

        <!-- Skeleton -->
        <div v-if="showSkeleton" class="mt-2 w-full space-y-2">
          <div class="h-3 w-full animate-pulse rounded bg-slate-200"></div>
          <div class="h-3 w-5/6 animate-pulse rounded bg-slate-200"></div>
          <div class="h-3 w-4/6 animate-pulse rounded bg-slate-200"></div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  text: {
    type: String,
    default: 'กำลังโหลดข้อมูล...'
  },
  fullscreen: {
    type: Boolean,
    default: false
  },
  showSkeleton: {
    type: Boolean,
    default: false
  },
  visible: {
    type: Boolean,
    default: true
  }
})

const wrapperClass = computed(() =>
  props.fullscreen
    ? 'fixed inset-0 z-[9999] flex items-center justify-center bg-white/60 backdrop-blur-sm'
    : 'flex w-full items-center justify-center py-8'
)
</script>
