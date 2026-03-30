import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      status: {
        success: "border-success/20 bg-success/10 text-success",
        pending: "border-warning/20 bg-warning/10 text-warning",
        failed: "border-danger/20 bg-danger/10 text-danger",
        neutral: "border-white/10 bg-white/5 text-text-secondary",
      },
    },
    defaultVariants: {
      status: "neutral",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, status, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ status }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
