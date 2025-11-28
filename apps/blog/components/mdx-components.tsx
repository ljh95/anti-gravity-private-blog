import Image from "next/image"
import { MDXRemote } from "next-mdx-remote/rsc"

import { Pre } from "@/components/pre"

const components = {
  Image,
  pre: Pre,
}

interface MdxProps {
  source: string
}

export function Mdx({ source }: MdxProps) {
  return (
    <MDXRemote
      source={source}
      components={components}
    />
  )
}
