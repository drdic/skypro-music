import { formatDuration } from '~/utils/formatDuration.js'

describe('formatDuration', () => {
  it('переводит секунды в формат минуты:секунды', () => {
    expect(formatDuration(0)).toBe('0:00')
    expect(formatDuration(5)).toBe('0:05')
    expect(formatDuration(59)).toBe('0:59')
    expect(formatDuration(60)).toBe('1:00')
    expect(formatDuration(215)).toBe('3:35')
    expect(formatDuration(3600)).toBe('60:00')
  })

  it('отбрасывает дробную часть', () => {
    expect(formatDuration(59.9)).toBe('0:59')
  })

  it('возвращает пустую строку для нечисловых значений', () => {
    expect(formatDuration('120')).toBe('')
    expect(formatDuration(null)).toBe('')
    expect(formatDuration(undefined)).toBe('')
    expect(formatDuration({})).toBe('')
  })

  it('возвращает пустую строку для NaN и бесконечности', () => {
    expect(formatDuration(Number.NaN)).toBe('')
    expect(formatDuration(Number.POSITIVE_INFINITY)).toBe('')
  })

  it('возвращает пустую строку для отрицательных значений', () => {
    expect(formatDuration(-1)).toBe('')
    expect(formatDuration(-120)).toBe('')
  })
})
