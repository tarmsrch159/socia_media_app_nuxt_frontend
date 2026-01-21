<template>
    <div class="w-full">
        <label v-if="label" class="block text-sm font-bold text-slate-700 mb-1.5">
            {{ label }}
        </label>
        <input :type="type" :value="modelValue"
            @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)" :placeholder="placeholder"
            class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium hover:bg-slate-100 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all outline-none placeholder:text-slate-400"
            :class="inputClass" />
        <p v-if="error" class="mt-1.5 text-xs font-bold text-rose-500">
            {{ error }}
        </p>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    modelValue?: string | number
    label?: string
    type?: string
    placeholder?: string
    error?: string
    inputClass?: string
}>()

defineEmits<{
    (e: 'update:modelValue', value: string): void
}>()
</script>
