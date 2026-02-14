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
        <section className="relative min-h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax-like feel */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/landing/hero_bg.jpg"
                    alt="Education for the whole family"
                    fill
                    priority
                    className="object-cover object-center scale-105 animate-pulse-slow"
                    unoptimized
                />
                {/* Modern Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="flex flex-col items-start max-w-4xl animate-fade-in-up">
                    {/* Glassmorphism Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-white mb-8 shadow-lg transition-transform hover:scale-105">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        {dict.hero.badge}
                    </div>

                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-white drop-shadow-lg leading-[1.1]">
                        {dict.hero.title_start}{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-pink-500">
                            {dict.hero.title_highlight}
                        </span>
                    </h1>

                    <p className="mt-8 max-w-2xl text-lg text-white/90 md:text-xl lg:text-2xl font-light leading-relaxed drop-shadow-md">
                        {dict.hero.description}
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <CtaButton variant="hero" asChild className="bg-primary hover:bg-primary/90 text-white min-w-[200px] h-14 text-lg shadow-xl shadow-primary/20">
                            <Link href="#programs">
                                {dict.hero.cta_programs} <ArrowRight className="h-5 w-5 ml-2" />
                            </Link>
                        </CtaButton>
                        <CtaButton variant="hero-outline" asChild className="border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 min-w-[200px] h-14 text-lg">
                            <Link href="https://www.clubability.org/dona/">
                                {dict.hero.cta_donate}
                            </Link>
                        </CtaButton>
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-10 right-10 animate-bounce-slow hidden lg:block">
                <div className="h-24 w-24 rounded-full bg-yellow-400/20 blur-3xl" />
            </div>
        </section>
    )
}
