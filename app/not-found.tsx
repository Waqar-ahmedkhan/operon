import Link from "next/link"
import { Compass, Home } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function NotFound() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6">
      <Empty className="max-w-md border shadow-xs">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Compass className="size-6 text-muted-foreground" />
          </EmptyMedia>
          <EmptyTitle>Page Not Found</EmptyTitle>
          <EmptyDescription>
            The workflow, room, or dashboard page you are looking for does not
            exist or has been moved.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild variant="default" className="gap-2">
            <Link href="/">
              <Home className="size-4" />
              Return to Workflows
            </Link>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  )
}
