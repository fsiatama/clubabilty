import Link from "next/link"
import { CtaButton } from "@/components/landing/cta-button"
import { Dictionary } from "@/i18n/get-dictionary"

interface CtaSectionProps {
    dict: Dictionary<'common'>;
}

export function CtaSection({ dict }: CtaSectionProps) {
    return (
        <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">
                    {dict.cta.title}
                </h2>
                <p className="mx-auto max-w-2xl text-lg opacity-90 mb-10">
                    {dict.cta.description}
                </p>
                <div className="flex flex-col gap-4 sm:flex-row justify-center">
                    <CtaButton variant="inverted" asChild>
                        <Link href="https://www.clubability.org/dona/">
                            {dict.cta.donate}
                        </Link>
                    </CtaButton>
                    <CtaButton variant="inverted-outline" asChild>
                        <Link href="https://www.clubability.org/volunteer/">
                            {dict.cta.volunteer}
                        </Link>
                    </CtaButton>
                </div>
            </div>
        </section>
    )
}
