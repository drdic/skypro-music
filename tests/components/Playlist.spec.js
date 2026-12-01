import { mount } from '@vue/test-utils'
import Playlist from '~/components/Playlist.vue'
import Track from '~/components/Track.vue'

const tracks = [
  {
    _id: 1,
    name: 'Chase',
    author: 'Alexander Nakarada',
    album: 'Epic',
    duration_in_seconds: 215,
  },
  {
    _id: 2,
    name: 'Open Sea',
    author: 'Frank Schroter',
    album: 'Sea',
    duration_in_seconds: 120,
  },
]

function mountPlaylist(props) {
  return mount(Playlist, {
    props,
    global: { components: { Track } },
  })
}

describe('Playlist', () => {
  it('отображает заголовки колонок', () => {
    const wrapper = mountPlaylist({ tracks })

    const titles = wrapper.findAll('.playlistTitle__col')
    expect(titles).toHaveLength(4)
    expect(titles[0].text()).toBe('Трек')
    expect(titles[1].text()).toBe('Исполнитель')
    expect(titles[2].text()).toBe('Альбом')
  })

  it('выводит по компоненту трека на каждый элемент списка', () => {
    const wrapper = mountPlaylist({ tracks })

    const items = wrapper.findAllComponents(Track)
    expect(items).toHaveLength(2)
    expect(items[0].props('track')).toEqual(tracks[0])
    expect(items[1].props('track')).toEqual(tracks[1])
  })

  it('передаёт активный трек и состояние воспроизведения', () => {
    const wrapper = mountPlaylist({ tracks, activeTrackId: 2, isPlaying: true })

    const items = wrapper.findAllComponents(Track)
    expect(items[0].props('isActive')).toBe(false)
    expect(items[0].props('isPlaying')).toBe(false)
    expect(items[1].props('isActive')).toBe(true)
    expect(items[1].props('isPlaying')).toBe(true)
  })

  it('не отмечает трек играющим, если плеер на паузе', () => {
    const wrapper = mountPlaylist({ tracks, activeTrackId: 2, isPlaying: false })

    const items = wrapper.findAllComponents(Track)
    expect(items[1].props('isActive')).toBe(true)
    expect(items[1].props('isPlaying')).toBe(false)
  })

  it('передаёт признак избранного по идентификатору трека', () => {
    const wrapper = mountPlaylist({ tracks, favoriteIds: [2] })

    const items = wrapper.findAllComponents(Track)
    expect(items[0].props('isFavorite')).toBe(false)
    expect(items[1].props('isFavorite')).toBe(true)
  })

  it('пробрасывает событие select от трека', async () => {
    const wrapper = mountPlaylist({ tracks })

    await wrapper.findAllComponents(Track)[0].vm.$emit('select', tracks[0])

    expect(wrapper.emitted('select')).toHaveLength(1)
    expect(wrapper.emitted('select')[0][0]).toEqual(tracks[0])
  })

  it('пробрасывает событие toggle-favorite от трека', async () => {
    const wrapper = mountPlaylist({ tracks })

    await wrapper.findAllComponents(Track)[1].vm.$emit('toggle-favorite', tracks[1])

    expect(wrapper.emitted('toggle-favorite')).toHaveLength(1)
    expect(wrapper.emitted('toggle-favorite')[0][0]).toEqual(tracks[1])
  })

  it('показывает пустой список без ошибок', () => {
    const wrapper = mountPlaylist({ tracks: [] })

    expect(wrapper.findAllComponents(Track)).toHaveLength(0)
    expect(wrapper.find('.content__playlist').exists()).toBe(true)
  })
})
