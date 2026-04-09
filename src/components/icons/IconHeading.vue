<template>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    :width="size" 
    :height="size" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    :stroke-width="strokeWidth"
    stroke-linecap="round" 
    stroke-linejoin="round"
  >
    <path d="M4 12h8"/>
    <path d="M4 18V6"/>
    <path d="M12 18V6"/>
    <path d="M17 10v8"/>
    <path d="M21 10v8"/>
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 20 },
  strokeWidth: { type: Number, default: 1.5 }
})
</script>