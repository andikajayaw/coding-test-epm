# coding-test

The goal of this project is to set up a calendar view that displays events based on provided mock data.

- [backend](./backend): A simple NestJS server that serves mock event data.
- [frontend](./frontend): A Vue.js application that fetches the event data and renders it in a calendar format.

## Requirements

- Render all days of a given month in a grid layout:
  - Days should be ordered left to right, top to bottom (like a standard calendar).
  - Each row represents a week (Monday to Sunday).
  - Use the existing [`CalendarView.vue`](./frontend/src/components/CalendarView.vue) component to render the calendar.
- For each day:
  - Display the correct date number.
  - Show all events from the provided mock data that occur on that day.
- Event handling:
  - An event should be displayed on every day it overlaps (not just its start or end date).
  - Events that span multiple days must be visually continuous across those days (e.g., connected across cells).
  - Use the existing [`CalendarEvent.vue`](./frontend/src/components/CalendarEvent.vue) component to render individual events. Extend it as needed.
- Data handling:
  - The existing `fetchData` function in [`data-fetcher.ts`](./frontend/src/data-fetcher.ts) should be used to fetch events from the backend. It should be implemented to fetch from the backend.
- There might be errors in the existing code. Please fix them as needed to meet the requirements.
