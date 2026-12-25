export function formatTime (duration: number = 0) {
  const hours = Math.floor(duration / 3600)
  const minutes = Math.floor(duration / 60) % 60
  const seconds = Math.floor(duration % 60)

  return new Intl.DurationFormat('en', {
    style: 'digital',
    hoursDisplay: hours ? 'always' : 'auto',
    minutesDisplay: 'always',
    secondsDisplay: 'always'
  }).format({ hours, minutes, seconds })
}

export function formatCompact (value: number = 0) {
  return new Intl.NumberFormat('en', {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1
  }).format(value)
}

export function formatDate (utc: string) {
  const instant = Temporal.Instant.from(utc)
  const now = Temporal.Now.instant()
  const seconds = now.since(instant).total('seconds')

  const formatter = new Intl.RelativeTimeFormat('es', {
    numeric: 'always'
  })

  const units = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['week', 604_800],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
    ['second', 1]
  ] as const

  for (const [unit, value] of units) {
    if (Math.abs(seconds) >= value || unit === 'second') {
      return formatter.format(-Math.trunc(seconds / value), unit)
    }
  }
}
