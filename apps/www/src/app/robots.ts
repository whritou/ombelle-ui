import { robotsRules } from '../site/seo'

export default function robots() {
  return robotsRules(process.env)
}
