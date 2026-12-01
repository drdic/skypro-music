const DEFAULT_BASE_URL = __APP_BASE_URL__

export function publicPath(path, baseURL = DEFAULT_BASE_URL) {
  return `${baseURL.replace(/\/+$/, '')}/${path.replace(/^\//, '')}`
}

export default publicPath
