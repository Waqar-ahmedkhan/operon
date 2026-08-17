"use client"

import { useEffect } from "react"
import Link from "next/link"
import * as Sentry from "@sentry/nextjs"
import { AlertCircle, RotateCcw, Home } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6">
      <Empty className="max-w-md border border-destructive/20 shadow-xs">
        <EmptyHeader>
          <EmptyMedia variant="icon" className="text-destructive bg-destructive/10">
            <AlertCircle className="size-6" />
          </EmptyMedia>
          <EmptyTitle>Something went wrong</EmptyTitle>
          <EmptyDescription>
            An unexpected error occurred while loading this page. Our telemetry
            has recorded this incident.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex flex-row gap-3">
          <Button onClick={reset} variant="default" className="gap-2">
            <RotateCcw className="size-4" />
            Try Again
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <Link href="/">
              <Home className="size-4" />
              Go Home
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
