import Link from "next/link"
import Image from "next/image"
import { CtaButton } from "@/components/landing/cta-button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dictionary } from "@/i18n/get-dictionary"

interface ProgramsSectionProps {
    dict: Dictionary<'common'>;
}

export function ProgramsSection({ dict }: ProgramsSectionProps) {
    return (
        <section id="programs" className="py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-yellow-400 text-black px-8 py-2 transform -rotate-1 inline-block uppercase shadow-lg">
                        {dict.programs.title}
                    </h2>
                    <p className="mt-6 max-w-2xl text-muted-foreground md:text-xl">
                        {dict.programs.description}
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* AI for Kids */}
                    <Card className="flex flex-col overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
                        <div className="relative h-56 w-full overflow-hidden">
                            <Image
                                src="https://placehold.co/600x400/3b82f6/ffffff/png?text=AI+for+Kids"
                                alt={dict.programs.kids_title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                            <CardTitle className="absolute bottom-4 left-4 text-2xl font-bold text-white drop-shadow-md">
                                {dict.programs.kids_title}
                            </CardTitle>
                        </div>
                        <CardContent className="flex-1 pt-6">
                            <p className="text-muted-foreground mb-4">{dict.programs.kids_desc}</p>
                            <ul className="space-y-2 text-sm text-foreground/80">
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
                                    {dict.programs.kids_li_1}
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
                                    {dict.programs.kids_li_2}
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-primary" />
                                    {dict.programs.kids_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-6">
                            <CtaButton variant="card-action" asChild className="w-full">
                                <Link href="#">{dict.programs.view_details}</Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>

                    {/* Technology for Moms */}
                    <Card className="flex flex-col overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
                        <div className="relative h-56 w-full overflow-hidden">
                            <Image
                                src="https://placehold.co/600x400/ec4899/ffffff/png?text=Tech+for+Moms"
                                alt={dict.programs.moms_title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                            <CardTitle className="absolute bottom-4 left-4 text-2xl font-bold text-white drop-shadow-md">
                                {dict.programs.moms_title}
                            </CardTitle>
                        </div>
                        <CardContent className="flex-1 pt-6">
                            <p className="text-muted-foreground mb-4">{dict.programs.moms_desc}</p>
                            <ul className="space-y-2 text-sm text-foreground/80">
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-pink-500" />
                                    {dict.programs.moms_li_1}
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-pink-500" />
                                    {dict.programs.moms_li_2}
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-pink-500" />
                                    {dict.programs.moms_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-6">
                            <CtaButton variant="card-action" className="w-full bg-pink-600 hover:bg-pink-700 text-white" asChild>
                                <Link href="#">{dict.programs.view_details}</Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>

                    {/* Summer Camps */}
                    <Card className="flex flex-col overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group">
                        <div className="relative h-56 w-full overflow-hidden">
                            <Image
                                src="https://placehold.co/600x400/22c55e/ffffff/png?text=Summer+Camps"
                                alt={dict.programs.camps_title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                            <CardTitle className="absolute bottom-4 left-4 text-2xl font-bold text-white drop-shadow-md">
                                {dict.programs.camps_title}
                            </CardTitle>
                        </div>
                        <CardContent className="flex-1 pt-6">
                            <p className="text-muted-foreground mb-4">{dict.programs.camps_desc}</p>
                            <ul className="space-y-2 text-sm text-foreground/80">
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
                                    {dict.programs.camps_li_1}
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
                                    {dict.programs.camps_li_2}
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
                                    {dict.programs.camps_li_3}
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pb-6">
                            <CtaButton variant="card-action" className="w-full bg-green-600 hover:bg-green-700 text-white" asChild>
                                <Link href="#">{dict.programs.view_details}</Link>
                            </CtaButton>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
