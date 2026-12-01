export function formatDuration(seconds) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0) return ''

  const total = Math.floor(seconds)
  const minutes = Math.floor(total / 60)
  const restSeconds = total % 60
  return `${minutes}:${String(restSeconds).padStart(2, '0')}`
}

export default formatDuration
