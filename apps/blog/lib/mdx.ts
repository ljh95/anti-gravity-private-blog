import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { Post } from "@/types"

const POSTS_PATH = path.join(process.cwd(), "content/blog")

export function getPostSlugs() {
  return fs.readdirSync(POSTS_PATH).filter((file) => /\.mdx?$/.test(file))
}

export function getPost(slug: string): Post {
  const realSlug = slug.replace(/\.mdx$/, "")
  const fullPath = path.join(POSTS_PATH, `${realSlug}.mdx`)
  const fileContents = fs.readFileSync(fullPath, "utf8")
  const { data, content } = matter(fileContents)

  // Calculate reading time (average 200 words per minute)
  const wordCount = content.split(/\s+/g).length
  const readingTime = Math.ceil(wordCount / 200)

  return {
    slug: realSlug,
    title: data.title,
    description: data.description,
    date: data.date,
    published: data.published,
    image: data.image,
    authors: data.authors,
    tags: data.tags,
    body: content,
    readingTime,
  }
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs()
  const posts = slugs
    .map((slug) => getPost(slug))
    .filter((post) => post.published)
    // Sort posts by date in descending order
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1))
  return posts
}
