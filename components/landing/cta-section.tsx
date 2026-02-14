import Link from "next/link"
import { CtaButton } from "@/components/landing/cta-button"
import { Dictionary } from "@/i18n/get-dictionary"

interface CtaSectionProps {
    dict: Dictionary<'common'>;
}

export function CtaSection({ dict }: CtaSectionProps) {
    return (
        <section className="py-24 relative overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-600 to-blue-600"></div>

            {/* Geometric Patterns */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-yellow-400 blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl mb-6 text-white drop-shadow-md">
                    {dict.cta.title}
                </h2>
                <p className="mx-auto max-w-2xl text-xl text-white/90 mb-10 font-light leading-relaxed">
                    {dict.cta.description}
                </p>

                <div className="flex flex-col gap-5 sm:flex-row justify-center items-center">
                    <CtaButton variant="inverted" asChild className="bg-white text-primary hover:bg-white/90 h-14 px-8 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <Link href="https://www.clubability.org/dona/">
                            {dict.cta.donate}
                        </Link>
                    </CtaButton>
                    <CtaButton variant="inverted-outline" asChild className="border-white text-white hover:bg-white/10 h-14 px-8 text-lg">
                        <Link href="https://www.clubability.org/volunteer/">
                            {dict.cta.volunteer}
                        </Link>
                    </CtaButton>
                </div>
            </div>
        </section>
    )
}
