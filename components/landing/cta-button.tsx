import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const ctaButtonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground shadow hover:bg-primary/90",
                outline:
                    "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
                secondary:
                    "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
                // Custom Landing Variants
                hero: "bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 text-lg px-8 py-6 h-auto rounded-full",
                "hero-outline": "border-2 border-primary text-primary bg-background/50 backdrop-blur-sm hover:bg-primary/10 text-lg px-8 py-6 h-auto rounded-full",
                inverted: "bg-background text-primary font-bold shadow-lg hover:bg-background/90 text-lg px-8 py-6 h-auto",
                "inverted-outline": "border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent text-lg px-8 py-6 h-auto",
                "card-action": "w-full",
            },
            size: {
                default: "h-9 px-4 py-2",
                sm: "h-8 rounded-md px-3 text-xs",
                lg: "h-10 rounded-md px-8",
                icon: "h-9 w-9",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface CtaButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof ctaButtonVariants> {
    asChild?: boolean
}

const CtaButton = React.forwardRef<HTMLButtonElement, CtaButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        return (
            <Button
                className={cn(ctaButtonVariants({ variant, size, className }))}
                ref={ref}
                asChild={asChild}
                {...props}
            />
        )
    }
)
CtaButton.displayName = "CtaButton"

export { CtaButton, ctaButtonVariants }
