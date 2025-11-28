import Link from "next/link"
import { getAllPosts } from "@/lib/mdx"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const posts = getAllPosts().slice(0, 3) // Get latest 3 posts

  return (
    <div className="container py-10">
      <section className="mx-auto flex max-w-[980px] flex-col items-start gap-2 pb-8 pt-8 md:pb-12 md:pt-12 lg:py-32 lg:pb-20">
        <h1 className="text-3xl font-bold leading-tight tracking-tighter md:text-5xl lg:leading-[1.1]">
          안녕하세요, <br className="hidden sm:inline" />
          개발자 jhlee의 블로그입니다.
        </h1>
        <p className="max-w-[750px] text-lg text-muted-foreground sm:text-xl">
          Next.js, React, 그리고 웹 개발에 대한 이야기를 기록합니다.
        </p>
        <div className="flex w-full items-center justify-start gap-2 py-2">
          <Link href="/blog">
            <Button size="lg">블로그 구경하기</Button>
          </Link>
          <Link href="https://github.com" target="_blank" rel="noreferrer">
            <Button variant="outline" size="lg">
              GitHub
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Card key={post.slug} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex gap-2 mb-2">
                {post.tags?.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <CardTitle className="line-clamp-2">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </CardTitle>
              <CardDescription className="line-clamp-3">
                {post.description}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <p className="text-sm text-muted-foreground">{post.date}</p>
            </CardFooter>
          </Card>
        ))}
      </section>
    </div>
  )
}
