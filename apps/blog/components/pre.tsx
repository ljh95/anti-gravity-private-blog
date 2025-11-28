"use client"

import * as React from "react"
import { CopyButton } from "@/components/copy-button"

export const Pre = ({
  children,
  ...props
}: React.HTMLAttributes<HTMLPreElement>) => {
  const [text, setText] = React.useState<string>("")

  const preRef = React.useRef<HTMLPreElement>(null)

  React.useEffect(() => {
    if (preRef.current) {
      setText(preRef.current.textContent || "")
    }
  }, [children])

  return (
    <div className="relative">
      <div className="absolute right-4 top-4 z-20">
        <CopyButton value={text} />
      </div>
      <pre ref={preRef} {...props}>
        {children}
      </pre>
    </div>
  )
}
