<template>
  <div :title="`${event.startDate} - ${event.endDate}`">
    {{ event.title }}
  </div>
</template>
<script lang="ts" setup>
defineProps({
  event: {
    type: Object,
    required: true,
  },
})
</script>
