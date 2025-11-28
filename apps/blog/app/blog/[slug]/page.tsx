import { notFound } from "next/navigation"
import { getAllPosts, getPost } from "@/lib/mdx"
import { Mdx } from "@/components/mdx-components"
import { ReadingProgress } from "@/components/reading-progress"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)

  if (!post) {
    return {}
  }

  return {
    title: post.title,
    description: post.description,
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="container py-6 lg:py-12">
      <ReadingProgress />
      <div className="space-y-4">
        <Link href="/blog">
            <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-muted-foreground">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Blog
            </Button>
        </Link>
        <h1 className="inline-block font-bold text-4xl leading-tight lg:text-5xl">
          {post.title}
        </h1>
        <div className="flex items-center gap-2 text-muted-foreground">
            <time dateTime={post.date}>{post.date}</time>
            {post.authors && (
                <>
                    <span>•</span>
                    <span>{post.authors.join(", ")}</span>
                </>
            )}
            {post.readingTime && (
                <>
                    <span>•</span>
                    <span>{post.readingTime}분 읽기</span>
                </>
            )}
        </div>
        <div className="flex gap-2">
            {post.tags?.map((tag) => (
                <Badge key={tag} variant="secondary">
                    {tag}
                </Badge>
            ))}
        </div>
      </div>
      <hr className="my-8" />
      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <Mdx source={post.body} />
      </div>
    </article>
  )
}
