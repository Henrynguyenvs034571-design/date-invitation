/**
 * Calendar helpers: turn the wall-clock date/time in config (in the date's own
 * time zone) into real UTC instants, so invites land at the right hour for
 * anyone opening the link, anywhere.
 */

function tzOffsetMs(utcMs, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(utcMs))
  const get = (t) => Number(parts.find((p) => p.type === t).value)
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'))
  return asUtc - utcMs
}

/** Wall-clock time in `timeZone` → Date (UTC instant). */
export function zonedToDate(day, time, timeZone) {
  const [y, m, d] = day.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  const naive = Date.UTC(y, m - 1, d, hh, mm)
  let utc = naive - tzOffsetMs(naive, timeZone)
  // second pass handles DST boundaries
  utc = naive - tzOffsetMs(utc, timeZone)
  return new Date(utc)
}

export function getEventTimes(date) {
  const start = zonedToDate(date.day, date.startTime, date.timeZone)
  const end = new Date(start.getTime() + date.durationMinutes * 60_000)
  return { start, end }
}

const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

const fullLocation = (date) => [date.location, date.address].filter(Boolean).join(', ')

export function googleCalendarUrl(date, details) {
  const { start, end } = getEventTimes(date)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: date.calendarTitle,
    dates: `${stamp(start)}/${stamp(end)}`,
    details,
    location: fullLocation(date),
    ctz: date.timeZone,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

const icsEscape = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1')

/** .ics file for Apple Calendar / Outlook. Returns an object URL. */
export function icsObjectUrl(date, details) {
  const { start, end } = getEventTimes(date)
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//date-invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${stamp(start)}-date-invitation`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${icsEscape(date.calendarTitle)}`,
    `DESCRIPTION:${icsEscape(details)}`,
    `LOCATION:${icsEscape(fullLocation(date))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  return URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
}

export function mapsUrl(date) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullLocation(date))}`
}

/** Pretty strings for the invitation card, shown in the date's own time zone. */
export function formatEvent(date) {
  const { start } = getEventTimes(date)
  const tz = date.timeZone
  return {
    weekday: new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: tz }).format(start),
    day: new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: tz }).format(start),
    time: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(start),
  }
}
