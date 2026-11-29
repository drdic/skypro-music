import {
  SORT_OPTIONS,
  UNKNOWN,
  filterTracks,
  getAuthor,
  getGenres,
  getYear,
  sortWithUnknownLast,
} from '~/utils/tracks.js'

const tracks = [
  {
    _id: 1,
    name: 'Первый трек',
    author: 'Исполнитель А',
    genre: ['рок', 'поп'],
    release_date: '2020-05-01',
    duration_in_seconds: 120,
  },
  {
    _id: 2,
    name: 'Второй трек',
    author: '-',
    genre: 'джаз',
    release_date: '2022-01-15',
    duration_in_seconds: 180,
  },
  {
    _id: 3,
    name: 'Третий трек',
    author: 'Исполнитель Б',
    release_date: '',
    duration_in_seconds: 240,
  },
]

const emptyFilters = {
  searchQuery: '',
  authors: [],
  years: [],
  genres: [],
  sort: SORT_OPTIONS[0],
}

describe('getAuthor', () => {
  it('возвращает имя исполнителя', () => {
    expect(getAuthor(tracks[0])).toBe('Исполнитель А')
  })

  it('возвращает заглушку для пустого или прочерка', () => {
    expect(getAuthor(tracks[1])).toBe(UNKNOWN)
    expect(getAuthor({ author: '   ' })).toBe(UNKNOWN)
    expect(getAuthor(null)).toBe(UNKNOWN)
  })
})

describe('getYear', () => {
  it('берёт год из даты релиза', () => {
    expect(getYear(tracks[0])).toBe('2020')
  })

  it('возвращает заглушку для пустой даты', () => {
    expect(getYear(tracks[2])).toBe(UNKNOWN)
    expect(getYear(undefined)).toBe(UNKNOWN)
  })
})

describe('getGenres', () => {
  it('возвращает массив жанров', () => {
    expect(getGenres(tracks[0])).toEqual(['рок', 'поп'])
  })

  it('оборачивает строку в массив', () => {
    expect(getGenres(tracks[1])).toEqual(['джаз'])
  })

  it('возвращает пустой массив без жанра', () => {
    expect(getGenres(tracks[2])).toEqual([])
    expect(getGenres({ genre: null })).toEqual([])
  })

  it('отбрасывает пустые значения в массиве', () => {
    expect(getGenres({ genre: ['рок', '', null] })).toEqual(['рок'])
  })
})

describe('sortWithUnknownLast', () => {
  it('переносит неизвестные значения в конец', () => {
    const items = [UNKNOWN, 'б', 'а', UNKNOWN]
    expect(sortWithUnknownLast(items, (a, b) => a.localeCompare(b))).toEqual([
      'а',
      'б',
      UNKNOWN,
      UNKNOWN,
    ])
  })

  it('сравнивает первые два значения', () => {
    expect(sortWithUnknownLast(['б', UNKNOWN], (a, b) => a.localeCompare(b))).toEqual([
      'б',
      UNKNOWN,
    ])
  })

  it('сравнивает значения, где вторым идёт неизвестное', () => {
    expect(sortWithUnknownLast([UNKNOWN, 'а'], (a, b) => a.localeCompare(b))).toEqual([
      'а',
      UNKNOWN,
    ])
  })

  it('не меняет исходный массив', () => {
    const items = ['б', 'а']
    sortWithUnknownLast(items, (a, b) => a.localeCompare(b))
    expect(items).toEqual(['б', 'а'])
  })
})

describe('filterTracks', () => {
  it('возвращает все треки без фильтров', () => {
    expect(filterTracks(tracks, emptyFilters)).toHaveLength(3)
  })

  it('работает без поискового запроса в фильтрах', () => {
    const filters = { authors: [], years: [], genres: [], sort: SORT_OPTIONS[0] }
    expect(filterTracks(tracks, filters)).toHaveLength(3)
  })

  it('пропускает трек без названия при поиске', () => {
    const result = filterTracks([{ _id: 9, author: 'Исполнитель А' }], {
      ...emptyFilters,
      searchQuery: 'что-то',
    })
    expect(result).toEqual([])
  })

  it('сортирует новые треки без даты релиза', () => {
    const result = filterTracks([{ _id: 1, release_date: '2020-01-01' }, { _id: 2 }], {
      ...emptyFilters,
      sort: SORT_OPTIONS[1],
    })
    expect(result.map((track) => track._id)).toEqual([1, 2])
  })

  it('сортирует старые треки без даты релиза', () => {
    const result = filterTracks([{ _id: 1, release_date: '2020-01-01' }, { _id: 2 }], {
      ...emptyFilters,
      sort: SORT_OPTIONS[2],
    })
    expect(result.map((track) => track._id)).toEqual([2, 1])
  })

  it('сортирует новые треки с датами и без даты', () => {
    const result = filterTracks(
      [{ _id: 1, release_date: '2020-01-01' }, { _id: 2 }, { _id: 3, release_date: '2021-01-01' }],
      { ...emptyFilters, sort: SORT_OPTIONS[1] },
    )
    expect(result.map((track) => track._id)).toEqual([3, 1, 2])
  })

  it('сортирует старые треки с датами и без даты', () => {
    const result = filterTracks(
      [{ _id: 1, release_date: '2021-01-01' }, { _id: 2 }, { _id: 3, release_date: '2020-01-01' }],
      { ...emptyFilters, sort: SORT_OPTIONS[2] },
    )
    expect(result.map((track) => track._id)).toEqual([2, 3, 1])
  })

  it('возвращает пустой массив для пустого списка', () => {
    expect(filterTracks(null, emptyFilters)).toEqual([])
  })

  it('фильтрует по поисковому запросу без учёта регистра', () => {
    const result = filterTracks(tracks, { ...emptyFilters, searchQuery: 'второй' })
    expect(result.map((track) => track._id)).toEqual([2])
  })

  it('фильтрует по исполнителям', () => {
    const result = filterTracks(tracks, {
      ...emptyFilters,
      authors: ['Исполнитель Б'],
    })
    expect(result.map((track) => track._id)).toEqual([3])
  })

  it('фильтрует по годам', () => {
    const result = filterTracks(tracks, { ...emptyFilters, years: ['2022'] })
    expect(result.map((track) => track._id)).toEqual([2])
  })

  it('фильтрует по жанрам', () => {
    const result = filterTracks(tracks, { ...emptyFilters, genres: ['поп'] })
    expect(result.map((track) => track._id)).toEqual([1])
  })

  it('сортирует сначала новые', () => {
    const result = filterTracks(tracks, { ...emptyFilters, sort: SORT_OPTIONS[1] })
    expect(result.map((track) => track._id)).toEqual([2, 1, 3])
  })

  it('сортирует сначала старые', () => {
    const result = filterTracks(tracks, { ...emptyFilters, sort: SORT_OPTIONS[2] })
    expect(result.map((track) => track._id)).toEqual([3, 1, 2])
  })
})
