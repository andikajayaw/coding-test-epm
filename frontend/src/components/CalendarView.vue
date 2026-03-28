<template>
  <div class="calendar-view">
    <h1>{{ monthLabel }}</h1>

    <!-- Error state -->
    <div v-if="error" class="calendar-error">
      {{ error }}
    </div>

    <!-- Day-of-week headers: Mon → Sun -->
    <div v-else class="calendar-grid">
      <div v-for="day in WEEKDAYS" :key="day" class="calendar-header">
        {{ day }}
      </div>

      <!-- Calendar cells -->
      <div
        v-for="(cell, index) in calendarCells"
        :key="index"
        class="calendar-cell"
        :class="{ 'other-month': !cell.inCurrentMonth }"
      >
        <div class="cell-date">{{ cell.date.getDate() }}</div>

        <CalendarEvent
          v-for="entry in cell.events"
          :key="entry.event.id"
          :event="entry.event"
          :is-row-start="entry.isRowStart"
          :is-row-end="entry.isRowEnd"
          :show-label="entry.showLabel"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import CalendarEvent from './CalendarEvent.vue'
import { fetchData } from '../data/data-fetcher'
import { buildCalendarCells } from '../utils/calendar'

// --- Config ---
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// Display April 2026 (month is 0-indexed)
const displayYear = 2026
const displayMonth = 3 // April

// --- State ---
const events = ref<Awaited<ReturnType<typeof fetchData>>>([])
const error = ref<string | null>(null)

// --- Month label ---
const monthLabel = computed(() => {
  return new Date(displayYear, displayMonth, 1).toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  })
})

// --- Build the grid cells ---
const calendarCells = computed(() => buildCalendarCells(displayYear, displayMonth, events.value))

// --- Fetch ---
onMounted(async () => {
  try {
    const startDate = new Date(displayYear, displayMonth, 1)
    const endDate = new Date(displayYear, displayMonth + 1, 0, 23, 59, 59)
    events.value = await fetchData({ startDate, endDate })
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load events. Please try again.'
  }
})
</script>

<style scoped>
.calendar-view {
  font-family: sans-serif;
  max-width: 900px;
  margin: 0 auto;
  padding: 16px;
}

h1 {
  text-align: center;
  margin-bottom: 16px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-left: 1px solid #ddd;
  border-top: 1px solid #ddd;
}

.calendar-header {
  text-align: center;
  font-weight: bold;
  padding: 8px 0;
  background: #f5f5f5;
  border-right: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
}

.calendar-cell {
  min-height: 100px;
  border-right: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
  padding: 4px;
  vertical-align: top;
}

.calendar-cell.other-month {
  background: #fafafa;
  color: #aaa;
}

.cell-date {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 4px;
}

.calendar-error {
  text-align: center;
  padding: 32px;
  color: #dc2626;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
}
</style>
