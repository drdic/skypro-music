import { mount } from '@vue/test-utils'
import Track from '~/components/Track.vue'

const track = {
  _id: 1,
  name: 'Chase',
  author: 'Alexander Nakarada',
  album: 'Epic',
  duration_in_seconds: 215,
}

function createTrack(overrides = {}) {
  return { ...track, ...overrides }
}

describe('Track', () => {
  it('отображает название, исполнителя, альбом и длительность', () => {
    const wrapper = mount(Track, { props: { track } })

    expect(wrapper.find('.track__titleLink').text()).toBe('Chase')
    expect(wrapper.find('.track__authorLink').text()).toBe('Alexander Nakarada')
    expect(wrapper.find('.track__albumLink').text()).toBe('Epic')
    expect(wrapper.find('.track__timeText').text()).toBe('3:35')
  })

  it('показывает заглушки для пустого исполнителя и альбома', () => {
    const wrapper = mount(Track, {
      props: { track: createTrack({ author: '  ', album: '-' }) },
    })

    expect(wrapper.find('.track__authorLink').text()).toBe('Неизвестно')
    expect(wrapper.find('.track__albumLink').text()).toBe('-')
  })

  it('подставляет заглушку, если исполнитель указан прочерком', () => {
    const wrapper = mount(Track, {
      props: { track: createTrack({ author: '-' }) },
    })

    expect(wrapper.find('.track__authorLink').text()).toBe('Неизвестно')
  })

  it('выделяет активный трек и показывает точку вместо иконки', () => {
    const wrapper = mount(Track, {
      props: { track, isActive: true, isPlaying: true },
    })

    expect(wrapper.find('.playlist__item').classes()).toContain('playlist__item_active')
    expect(wrapper.find('.track__titleDot').exists()).toBe(true)
    expect(wrapper.find('.track__titleDot').classes()).toContain('track__titleDot_pulsing')
    expect(wrapper.find('.track__titleSvg').exists()).toBe(false)
  })

  it('показывает статичную точку, если трек активен, но на паузе', () => {
    const wrapper = mount(Track, {
      props: { track, isActive: true, isPlaying: false },
    })

    expect(wrapper.find('.track__titleDot').exists()).toBe(true)
    expect(wrapper.find('.track__titleDot').classes()).not.toContain('track__titleDot_pulsing')
  })

  it('показывает иконку ноты, если трек не активен', () => {
    const wrapper = mount(Track, { props: { track } })

    expect(wrapper.find('.track__titleSvg').exists()).toBe(true)
    expect(wrapper.find('.track__titleDot').exists()).toBe(false)
  })

  it('отправляет событие select при клике по треку', async () => {
    const wrapper = mount(Track, { props: { track } })

    await wrapper.find('.playlist__item').trigger('click')

    expect(wrapper.emitted('select')).toHaveLength(1)
    expect(wrapper.emitted('select')[0][0]).toEqual(track)
  })

  it('отправляет событие toggle-favorite при клике по кнопке лайка', async () => {
    const wrapper = mount(Track, { props: { track } })

    await wrapper.find('.track__timeLike').trigger('click')

    expect(wrapper.emitted('toggle-favorite')).toHaveLength(1)
    expect(wrapper.emitted('toggle-favorite')[0][0]).toEqual(track)
    expect(wrapper.emitted('select')).toBeUndefined()
  })

  it('выделяет кнопку лайка для избранного трека', () => {
    const favorite = mount(Track, { props: { track, isFavorite: true } })
    const regular = mount(Track, { props: { track } })

    expect(favorite.find('.track__timeLike').classes()).toContain('track__timeLike_active')
    expect(favorite.find('.track__timeLike').attributes('aria-label')).toBe(
      'Убрать из избранного',
    )
    expect(regular.find('.track__timeLike').classes()).not.toContain('track__timeLike_active')
    expect(regular.find('.track__timeLike').attributes('aria-label')).toBe('Добавить в избранное')
  })
})
