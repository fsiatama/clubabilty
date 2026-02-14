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
                    <Card className="flex flex-col overflow-hidden border-0 shadow-lg group bg-card hover:shadow-2xl transition-all duration-300">
                        <div className="relative h-64 w-full overflow-hidden">
                            <Image
                                src="https://placehold.co/600x400/3b82f6/ffffff/png?text=AI+for+Kids"
                                alt={dict.programs.kids_title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <CardTitle className="text-2xl font-bold text-white mb-1">
                                    {dict.programs.kids_title}
                                </CardTitle>
                            </div>
                        </div>
                        <CardContent className="flex-1 pt-6 px-6">
                            <p className="text-muted-foreground mb-6 leading-relaxed">{dict.programs.kids_desc}</p>
                            <ul className="space-y-3 text-sm text-foreground/80">
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                                    {dict.programs.kids_li_1}
                                </li>
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                                    {dict.programs.kids_li_2}
                                </li>
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                                    {dict.programs.kids_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-8 px-6 pt-2">
                            <CtaButton variant="default" asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all">
                                <Link href="#">{dict.programs.view_details} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>

                    {/* Technology for Moms */}
                    <Card className="flex flex-col overflow-hidden border-0 shadow-lg group bg-card hover:shadow-2xl transition-all duration-300">
                        <div className="relative h-64 w-full overflow-hidden">
                            <Image
                                src="https://placehold.co/600x400/ec4899/ffffff/png?text=Tech+for+Moms"
                                alt={dict.programs.moms_title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <CardTitle className="text-2xl font-bold text-white mb-1">
                                    {dict.programs.moms_title}
                                </CardTitle>
                            </div>
                        </div>
                        <CardContent className="flex-1 pt-6 px-6">
                            <p className="text-muted-foreground mb-6 leading-relaxed">{dict.programs.moms_desc}</p>
                            <ul className="space-y-3 text-sm text-foreground/80">
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-pink-500 shrink-0" />
                                    {dict.programs.moms_li_1}
                                </li>
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-pink-500 shrink-0" />
                                    {dict.programs.moms_li_2}
                                </li>
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-pink-500 shrink-0" />
                                    {dict.programs.moms_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-8 px-6 pt-2">
                            <CtaButton variant="default" className="w-full bg-pink-600 hover:bg-pink-700 text-white shadow-md hover:shadow-lg transition-all" asChild>
                                <Link href="#">{dict.programs.view_details} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>

                    {/* Summer Camps */}
                    <Card className="flex flex-col overflow-hidden border-0 shadow-lg group bg-card hover:shadow-2xl transition-all duration-300">
                        <div className="relative h-64 w-full overflow-hidden">
                            <Image
                                src="https://placehold.co/600x400/22c55e/ffffff/png?text=Summer+Camps"
                                alt={dict.programs.camps_title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                            <div className="absolute bottom-0 left-0 p-6 w-full">
                                <CardTitle className="text-2xl font-bold text-white mb-1">
                                    {dict.programs.camps_title}
                                </CardTitle>
                            </div>
                        </div>
                        <CardContent className="flex-1 pt-6 px-6">
                            <p className="text-muted-foreground mb-6 leading-relaxed">{dict.programs.camps_desc}</p>
                            <ul className="space-y-3 text-sm text-foreground/80">
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-green-500 shrink-0" />
                                    {dict.programs.camps_li_1}
                                </li>
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-green-500 shrink-0" />
                                    {dict.programs.camps_li_2}
                                </li>
                                <li className="flex items-start">
                                    <span className="mt-1.5 mr-3 h-1.5 w-1.5 rounded-full bg-green-500 shrink-0" />
                                    {dict.programs.camps_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-8 px-6 pt-2">
                            <CtaButton variant="default" className="w-full bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all" asChild>
                                <Link href="#">{dict.programs.view_details} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
