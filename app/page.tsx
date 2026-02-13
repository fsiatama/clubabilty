import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/landing/hero-section"
import { AboutSection } from "@/components/landing/about-section"
import { ProgramsSection } from "@/components/landing/programs-section"
import { StatsSection } from "@/components/landing/stats-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { CtaSection } from "@/components/landing/cta-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
    return (
        <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">
                <HeroSection />
                <AboutSection />
                <StatsSection />
                <ProgramsSection />
                <TestimonialsSection />
                <CtaSection />
            </main>
            <SiteFooter />
        </div>
    )
}