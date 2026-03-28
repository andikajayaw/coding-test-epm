import { describe, it, expect } from 'vitest'
import { isSameDay, buildCalendarCells } from './calendar'
import type { CalendarEvent } from '../data/data-fetcher'

// ─── isSameDay ───────────────────────────────────────────────────────────────

describe('isSameDay', () => {
  it('returns true for the same date regardless of time', () => {
    const a = new Date('2026-04-01T08:00:00')
    const b = new Date('2026-04-01T23:59:59')
    expect(isSameDay(a, b)).toBe(true)
  })

  it('returns false for different days', () => {
    const a = new Date('2026-04-01')
    const b = new Date('2026-04-02')
    expect(isSameDay(a, b)).toBe(false)
  })

  it('returns false for same day in different months', () => {
    const a = new Date('2026-03-05')
    const b = new Date('2026-04-05')
    expect(isSameDay(a, b)).toBe(false)
  })
})

// ─── buildCalendarCells ──────────────────────────────────────────────────────

describe('buildCalendarCells', () => {
  // April 2026: starts on Wednesday → 2 padding cells (Mon 30, Tue 31 March)
  // 30 days in April + 2 leading + 3 trailing = 35 cells (5 rows)
  it('generates the correct number of cells for April 2026', () => {
    const cells = buildCalendarCells(2026, 3, [])
    expect(cells.length).toBe(35)
  })

  it('marks cells outside the current month as inCurrentMonth=false', () => {
    const cells = buildCalendarCells(2026, 3, [])
    // First cell = March 30
    expect(cells[0]!.inCurrentMonth).toBe(false)
    // Cell index 2 = April 1
    expect(cells[2]!.inCurrentMonth).toBe(true)
    // Last 3 cells = May 1,2,3
    expect(cells[32]!.inCurrentMonth).toBe(false)
  })

  it('displays a multi-day event on every overlapping day', () => {
    const event: CalendarEvent = {
      id: 1,
      label: 'Event 1',
      startDate: new Date('2026-04-01T10:00:00'),
      endDate: new Date('2026-04-05T12:00:00'),
    }
    const cells = buildCalendarCells(2026, 3, [event])
    // April 1–5 = cell indices 2–6
    const aprilCells = cells.filter((c) => c.inCurrentMonth)
    const withEvent = aprilCells.filter((c) => c.events.length > 0)
    // Should appear on Apr 1, 2, 3, 4, 5
    expect(withEvent.length).toBe(5)
    withEvent.forEach((c) => {
      expect(c.events[0]!.event.id).toBe(1)
    })
  })

  it('displays a single-day event (no endDate) only on its start day', () => {
    const event: CalendarEvent = {
      id: 7,
      label: 'Event 7',
      startDate: new Date('2026-04-21T19:00:00'),
      endDate: null,
    }
    const cells = buildCalendarCells(2026, 3, [event])
    const withEvent = cells.filter((c) => c.events.length > 0)
    expect(withEvent.length).toBe(1)
    expect(withEvent[0]!.date.getDate()).toBe(21)
  })

  it('shows an event that started before the month on the first visible cell', () => {
    const event: CalendarEvent = {
      id: 5,
      label: 'Event 5',
      startDate: new Date('2026-03-15T11:00:00'),
      endDate: new Date('2026-04-03T15:00:00'),
    }
    const cells = buildCalendarCells(2026, 3, [event])
    // Should appear on padding cells (Mar 30,31) AND Apr 1,2,3
    const withEvent = cells.filter((c) => c.events.length > 0)
    expect(withEvent.length).toBe(5) // Mar30, Mar31, Apr1, Apr2, Apr3
    // First occurrence must have showLabel=true
    expect(withEvent[0]!.events[0]!.showLabel).toBe(true)
  })

  it('resets isRowStart and showLabel at the start of each new week row', () => {
    // Event 1 spans Apr 1 (Wed) to Apr 5 (Sun) — crosses into a new row on Mon Apr 6? No.
    // Use an event that spans across a Sunday→Monday boundary: Apr 4 (Sat) to Apr 8 (Wed)
    const event: CalendarEvent = {
      id: 99,
      label: 'Cross-week',
      startDate: new Date('2026-04-04T00:00:00'),
      endDate: new Date('2026-04-08T00:00:00'),
    }
    const cells = buildCalendarCells(2026, 3, [event])
    const withEvent = cells.filter((c) => c.events.length > 0)

    // Apr 4 (Sat) → isRowStart=true (actual start), showLabel=true
    const apr4 = withEvent.find((c) => c.date.getDate() === 4)!
    expect(apr4.events[0]!.isRowStart).toBe(true)
    expect(apr4.events[0]!.showLabel).toBe(true)

    // Apr 5 (Sun) → isRowEnd=true (end of row), isRowStart=false
    const apr5 = withEvent.find((c) => c.date.getDate() === 5)!
    expect(apr5.events[0]!.isRowEnd).toBe(true)
    expect(apr5.events[0]!.isRowStart).toBe(false)

    // Apr 6 (Mon) → isRowStart=true (new row), showLabel=true
    const apr6 = withEvent.find((c) => c.date.getDate() === 6)!
    expect(apr6.events[0]!.isRowStart).toBe(true)
    expect(apr6.events[0]!.showLabel).toBe(true)

    // Apr 8 (Wed) → isRowEnd=true (actual event end)
    const apr8 = withEvent.find((c) => c.date.getDate() === 8)!
    expect(apr8.events[0]!.isRowEnd).toBe(true)
  })

  it('does not show an event outside the grid range', () => {
    const event: CalendarEvent = {
      id: 8,
      label: 'Event 8',
      startDate: new Date('2026-06-06T09:00:00'),
      endDate: new Date('2026-06-08T17:00:00'),
    }
    const cells = buildCalendarCells(2026, 3, [event])
    const withEvent = cells.filter((c) => c.events.length > 0)
    expect(withEvent.length).toBe(0)
  })
})
