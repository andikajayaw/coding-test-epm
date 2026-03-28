import type { CalendarEvent } from '../data/data-fetcher'

export interface CellEvent {
  event: CalendarEvent
  isRowStart: boolean
  isRowEnd: boolean
  showLabel: boolean
}

export interface CalendarCell {
  date: Date
  inCurrentMonth: boolean
  events: CellEvent[]
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function buildCalendarCells(
  year: number,
  month: number, // 0-indexed
  events: CalendarEvent[],
): CalendarCell[] {
  const firstOfMonth = new Date(year, month, 1)
  const lastOfMonth = new Date(year, month + 1, 0)

  // Mon=0 … Sun=6
  const startDayOfWeek = (firstOfMonth.getDay() + 6) % 7

  const cells: CalendarCell[] = []

  // Pad with days from previous month
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const d = new Date(firstOfMonth)
    d.setDate(d.getDate() - i - 1)
    cells.push({ date: d, inCurrentMonth: false, events: [] })
  }

  // Days of current month
  for (let d = 1; d <= lastOfMonth.getDate(); d++) {
    cells.push({ date: new Date(year, month, d), inCurrentMonth: true, events: [] })
  }

  // Pad end to complete the last week row
  const remaining = (7 - (cells.length % 7)) % 7
  for (let i = 1; i <= remaining; i++) {
    const d = new Date(lastOfMonth)
    d.setDate(d.getDate() + i)
    cells.push({ date: d, inCurrentMonth: false, events: [] })
  }

  // Assign events to cells using row-segment logic
  for (const event of events) {
    const eventEnd = event.endDate ?? event.startDate

    cells.forEach((cell, cellIndex) => {
      const dayStart = new Date(cell.date)
      dayStart.setHours(0, 0, 0, 0)
      const dayEnd = new Date(cell.date)
      dayEnd.setHours(23, 59, 59, 999)

      if (event.startDate > dayEnd || eventEnd < dayStart) return

      const colIndex = cellIndex % 7 // 0=Mon … 6=Sun

      const isRowStart = isSameDay(event.startDate, cell.date) || colIndex === 0
      const isRowEnd = isSameDay(eventEnd, cell.date) || colIndex === 6
      const showLabel = isRowStart

      cell.events.push({ event, isRowStart, isRowEnd, showLabel })
    })
  }

  return cells
}
