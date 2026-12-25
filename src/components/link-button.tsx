import type { VariantProps } from "class-variance-authority"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** A link styled as a button. Links to other sites open in a new tab. */
export function LinkButton({
  className,
  variant,
  size,
  href,
  ...props
}: React.ComponentProps<"a"> &
  VariantProps<typeof buttonVariants> & { href: string }) {
  return (
    <a
      href={href}
      {...(!href.startsWith("#") && { target: "_blank", rel: "noreferrer" })}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
