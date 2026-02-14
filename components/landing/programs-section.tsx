import Link from "next/link"
import Image from "next/image"
import { CtaButton } from "@/components/landing/cta-button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dictionary } from "@/i18n/get-dictionary"
import { ArrowRight } from "lucide-react"

interface ProgramsSectionProps {
    dict: Dictionary<'common'>;
}

export function ProgramsSection({ dict }: ProgramsSectionProps) {
    return (
        <section id="programs" className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-4">
                        {dict.programs?.label || "Programas"}
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-foreground">
                        {dict.programs.title}
                    </h2>
                    <div className="h-1.5 w-20 bg-primary rounded-full mt-4 mb-6" />
                    <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
                        {dict.programs.description}
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* AI for Kids */}
                    <Card className="flex flex-col overflow-hidden border-0 shadow-lg group bg-card hover:shadow-2xl transition-all duration-500 rounded-3xl p-0">
                        <div className="relative h-64 w-full overflow-hidden bg-muted">
                            <Image
                                src="https://placehold.co/600x400/3b82f6/ffffff/png?text=AI+for+Kids"
                                alt={dict.programs.kids_title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                unoptimized
                            />
                        </div>
                        <CardContent className="flex-1 pt-8 px-8">
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold tracking-tight text-foreground mb-2">
                                    {dict.programs.kids_title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed text-base">
                                    {dict.programs.kids_desc}
                                </p>
                            </div>
                            <ul className="space-y-3 text-sm font-medium text-foreground/80 mt-6 md:min-h-[100px]">
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                                    {dict.programs.kids_li_1}
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                                    {dict.programs.kids_li_2}
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                                    {dict.programs.kids_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-8 px-8 pt-4">
                            <CtaButton variant="default" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl h-12 shadow-md hover:shadow-lg transition-all" asChild>
                                <Link href="#" className="flex items-center justify-center gap-2">
                                    {dict.programs.view_details}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>

                    {/* Technology for Moms */}
                    <Card className="flex flex-col overflow-hidden border-0 shadow-lg group bg-card hover:shadow-2xl transition-all duration-500 rounded-3xl p-0">
                        <div className="relative h-64 w-full overflow-hidden bg-muted">
                            <Image
                                src="https://placehold.co/600x400/ec4899/ffffff/png?text=Tech+for+Moms"
                                alt={dict.programs.moms_title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                unoptimized
                            />
                        </div>
                        <CardContent className="flex-1 pt-8 px-8">
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold tracking-tight text-foreground mb-2">
                                    {dict.programs.moms_title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed text-base">
                                    {dict.programs.moms_desc}
                                </p>
                            </div>
                            <ul className="space-y-3 text-sm font-medium text-foreground/80 mt-6 md:min-h-[100px]">
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-pink-500" />
                                    {dict.programs.moms_li_1}
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-pink-500" />
                                    {dict.programs.moms_li_2}
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-pink-500" />
                                    {dict.programs.moms_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-8 px-8 pt-4">
                            <CtaButton variant="default" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl h-12 shadow-md hover:shadow-lg transition-all" asChild>
                                <Link href="#" className="flex items-center justify-center gap-2">
                                    {dict.programs.view_details}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>

                    {/* Summer Camps */}
                    <Card className="flex flex-col overflow-hidden border-0 shadow-lg group bg-card hover:shadow-2xl transition-all duration-500 rounded-3xl p-0">
                        <div className="relative h-64 w-full overflow-hidden bg-muted">
                            <Image
                                src="https://placehold.co/600x400/22c55e/ffffff/png?text=Summer+Camps"
                                alt={dict.programs.camps_title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                unoptimized
                            />
                        </div>
                        <CardContent className="flex-1 pt-8 px-8">
                            <div className="mb-4">
                                <h3 className="text-2xl font-bold tracking-tight text-foreground mb-2">
                                    {dict.programs.camps_title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed text-base">
                                    {dict.programs.camps_desc}
                                </p>
                            </div>
                            <ul className="space-y-3 text-sm font-medium text-foreground/80 mt-6 md:min-h-[100px]">
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500" />
                                    {dict.programs.camps_li_1}
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500" />
                                    {dict.programs.camps_li_2}
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-green-500" />
                                    {dict.programs.camps_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-8 px-8 pt-4">
                            <CtaButton variant="default" className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl h-12 shadow-md hover:shadow-lg transition-all" asChild>
                                <Link href="#" className="flex items-center justify-center gap-2">
                                    {dict.programs.view_details}
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
