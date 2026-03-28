export interface CalendarEvent {
  id: number
  label: string
  startDate: Date
  endDate: Date | null
}

export async function fetchData({
  startDate,
  endDate,
}: {
  startDate: Date
  endDate: Date
}): Promise<CalendarEvent[]> {
  const params = new URLSearchParams({
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
  })

  const response = await fetch(`http://localhost:3000/mock-data?${params}`)
  if (!response.ok) {
    throw new Error(`Failed to fetch events: ${response.statusText}`)
  }

  const data = await response.json()

  return data.map((item: any) => ({
    ...item,
    startDate: new Date(item.startDate),
    endDate: item.endDate ? new Date(item.endDate) : null,
  }))
}
