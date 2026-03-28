<template>
  <div
    class="calendar-event"
    :class="{
      'is-row-start': isRowStart,
      'is-row-end': isRowEnd,
    }"
    :style="{ backgroundColor: eventColor }"
    :title="`${event.label}: ${event.startDate} - ${event.endDate ?? 'single day'}`"
  >
    <span v-if="showLabel" class="event-label">{{ event.label }}</span>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const PALETTE = [
  '#3b82f6', // blue
  '#f97316', // orange
  '#22c55e', // green
  '#a855f7', // purple
  '#ef4444', // red
  '#14b8a6', // teal
  '#f59e0b', // amber
  '#ec4899', // pink
]

const props = defineProps({
  event: {
    type: Object,
    required: true,
  },
  isRowStart: {
    type: Boolean,
    default: false,
  },
  isRowEnd: {
    type: Boolean,
    default: false,
  },
  showLabel: {
    type: Boolean,
    default: false,
  },
})

const eventColor = computed(() => PALETTE[props.event.id % PALETTE.length])
</script>

<style scoped>
.calendar-event {
  color: white;
  font-size: 12px;
  height: 22px;
  line-height: 22px;
  margin-bottom: 2px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 0 8px;
  border-radius: 0;
}

/* Round left edge only at row-segment start */
.calendar-event.is-row-start {
  border-radius: 4px 0 0 4px;
}

/* Round right edge only at row-segment end */
.calendar-event.is-row-end {
  border-radius: 0 4px 4px 0;
}

/* Single-day or same-cell start+end */
.calendar-event.is-row-start.is-row-end {
  border-radius: 4px;
}

.event-label {
  font-weight: 500;
}
</style>
