import Link from "next/link"
import Image from "next/image"
import { CtaButton } from "@/components/landing/cta-button"
import { ArrowRight } from "lucide-react"
import { Dictionary } from "@/i18n/get-dictionary"

interface HeroSectionProps {
    dict: Dictionary<'common'>;
}

export function HeroSection({ dict }: HeroSectionProps) {
    return (
        <section className="relative h-[600px] md:h-[700px] lg:h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/landing/hero_bg.png"
                    alt="Education for the whole family"
                    fill
                    priority
                    className="object-cover object-center"
                    unoptimized
                />
                <div className="absolute inset-0 bg-black/50" /> {/* Dark overlay for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center rounded-full border border-primary/50 bg-primary/10 backdrop-blur-sm px-3 py-1 text-sm font-medium text-primary-foreground mb-8">
                        {dict.hero.badge}
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-5xl text-white drop-shadow-md">
                        {dict.hero.title_start}{" "}
                        <span className="text-primary">
                            {dict.hero.title_highlight}
                        </span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl drop-shadow-sm">
                        {dict.hero.description}
                    </p>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <CtaButton variant="hero" asChild className="bg-primary hover:bg-primary/90 text-white">
                            <Link href="#programs">
                                {dict.hero.cta_programs} <ArrowRight className="h-4 w-4 ml-2" />
                            </Link>
                        </CtaButton>
                        <CtaButton variant="hero-outline" asChild className="border-white text-white hover:bg-white/20">
                            <Link href="https://www.clubability.org/dona/">
                                {dict.hero.cta_donate}
                            </Link>
                        </CtaButton>
                    </div>
                </div>
            </div>
        </section>
    )
}
