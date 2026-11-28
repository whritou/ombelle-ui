import { absoluteUrl, sitePaths } from '../site/seo'

export default function sitemap() {
  return sitePaths().map(({ path, priority, changeFrequency }) => ({ url: absoluteUrl(path), priority, changeFrequency }))
}
