<template>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    :width="size" 
    :height="size" 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2.182c5.425 0 9.818 4.393 9.818 9.818S17.425 21.818 12 21.818 2.182 17.425 2.182 12 6.575 2.182 12 2.182z"/>
  </svg>
</template>

<script setup>
defineProps({
  size: { type: [Number, String], default: 20 }
})
</script>