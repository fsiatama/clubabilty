import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/landing/hero-section"
import { AboutSection } from "@/components/landing/about-section"
import { ProgramsSection } from "@/components/landing/programs-section"
import { StatsSection } from "@/components/landing/stats-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { AwardsSection } from "@/components/landing/awards-section"
import { SponsorsSection } from "@/components/landing/sponsors-section"
import { CtaSection } from "@/components/landing/cta-section"
import { SiteFooter } from "@/components/site-footer"
import { Locale } from "@/lib/i18n-config"
import { getDictionary } from "@/i18n/get-dictionary"

interface LangPageProps {
    params: Promise<{
        lang: Locale;
    }>;
}

export default async function Page({ params }: LangPageProps) {
    const { lang } = await params;
    const dictionary = await getDictionary(lang as Locale, "common");
    return (
        <div className="flex min-h-screen flex-col">
            <SiteHeader dict={dictionary} />
            <main className="flex-1">
                <HeroSection dict={dictionary} />
                <AwardsSection dict={dictionary} />
                <SponsorsSection dict={dictionary} />
                <StatsSection dict={dictionary} />
                <ProgramsSection dict={dictionary} />
                <AboutSection dict={dictionary} />
                <TestimonialsSection dict={dictionary} />
                <CtaSection dict={dictionary} />
            </main>
            <SiteFooter dict={dictionary} />
        </div>
    )
}