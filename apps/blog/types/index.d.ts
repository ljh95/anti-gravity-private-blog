export type Post = {
  slug: string
  title: string
  description?: string
  date: string
  published: boolean
  image?: string
  authors?: string[]
  tags?: string[]
  body: string
  readingTime?: number
}
