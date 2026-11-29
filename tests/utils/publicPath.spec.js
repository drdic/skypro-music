import { publicPath } from '~/utils/publicPath.js'

describe('publicPath', () => {
  it('добавляет базовый путь к относительному адресу', () => {
    expect(publicPath('img/logo.png')).toBe('/img/logo.png')
  })

  it('не дублирует слеши', () => {
    expect(publicPath('/img/logo.png')).toBe('/img/logo.png')
  })

  it('убирает завершающий слеш базового пути', () => {
    expect(publicPath('img/logo.png', '/music/')).toBe('/music/img/logo.png')
  })

  it('работает с пустым базовым путём', () => {
    expect(publicPath('img/logo.png', '')).toBe('/img/logo.png')
  })

  it('работает с пустым адресом файла', () => {
    expect(publicPath('', '/music')).toBe('/music/')
  })
})
