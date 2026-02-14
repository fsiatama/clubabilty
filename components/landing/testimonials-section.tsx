import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { Dictionary } from "@/i18n/get-dictionary"
import Image from "next/image"

interface TestimonialsSectionProps {
    dict: Dictionary<'common'>;
}

export function TestimonialsSection({ dict }: TestimonialsSectionProps) {
    return (
        <section id="testimonials" className="py-24 bg-muted/50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase mb-3">
                        {dict.testimonials.label || "TESTIMONIOS"}
                    </span>
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-foreground">
                        {dict.testimonials.title}
                    </h2>
                    <div className="h-1.5 w-20 bg-primary rounded-full mt-4 mb-6" />
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 pt-8">
                    {/* Card 1 */}
                    <Card className="bg-background border-none shadow-xl relative overflow-visible mt-12 hover:-translate-y-2 transition-transform duration-300">
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                            <div className="relative h-24 w-24 rounded-full border-4 border-background overflow-hidden shadow-lg ring-2 ring-primary/20">
                                <Image
                                    src="https://placehold.co/150x150/ffecd1/000000/png?text=Maria"
                                    alt="Student"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                        <CardContent className="pt-16 text-center pb-8 px-8 flex flex-col h-full">
                            <div className="flex justify-center mb-6">
                                <Quote className="w-10 h-10 text-primary/20" />
                            </div>
                            <p className="text-muted-foreground mb-6 italic text-lg leading-relaxed flex-grow">
                                "{dict.testimonials.quote_1}"
                            </p>
                            <div className="border-t pt-6 w-full">
                                <h4 className="text-xl font-bold text-foreground">{dict.testimonials.author_1}</h4>
                                <p className="text-sm text-primary font-semibold tracking-wide uppercase mt-1">{dict.testimonials.role_1}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Card 2 */}
                    <Card className="bg-background border-none shadow-xl relative overflow-visible mt-12 hover:-translate-y-2 transition-transform duration-300">
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                            <div className="relative h-24 w-24 rounded-full border-4 border-background overflow-hidden shadow-lg ring-2 ring-primary/20">
                                <Image
                                    src="https://placehold.co/150x150/d1fae5/000000/png?text=Carlos"
                                    alt="Parent"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                        <CardContent className="pt-16 text-center pb-8 px-8 flex flex-col h-full">
                            <div className="flex justify-center mb-6">
                                <Quote className="w-10 h-10 text-primary/20" />
                            </div>
                            <p className="text-muted-foreground mb-6 italic text-lg leading-relaxed flex-grow">
                                "{dict.testimonials.quote_2}"
                            </p>
                            <div className="border-t pt-6 w-full">
                                <h4 className="text-xl font-bold text-foreground">{dict.testimonials.author_2}</h4>
                                <p className="text-sm text-primary font-semibold tracking-wide uppercase mt-1">{dict.testimonials.role_2}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Card 3 */}
                    <Card className="bg-background border-none shadow-xl relative overflow-visible mt-12 hover:-translate-y-2 transition-transform duration-300">
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                            <div className="relative h-24 w-24 rounded-full border-4 border-background overflow-hidden shadow-lg ring-2 ring-primary/20">
                                <Image
                                    src="https://placehold.co/150x150/dbeafe/000000/png?text=Ana"
                                    alt="Student"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                        <CardContent className="pt-16 text-center pb-8 px-8 flex flex-col h-full">
                            <div className="flex justify-center mb-6">
                                <Quote className="w-10 h-10 text-primary/20" />
                            </div>
                            <p className="text-muted-foreground mb-6 italic text-lg leading-relaxed flex-grow">
                                "{dict.testimonials.quote_3}"
                            </p>
                            <div className="border-t pt-6 w-full">
                                <h4 className="text-xl font-bold text-foreground">{dict.testimonials.author_3}</h4>
                                <p className="text-sm text-primary font-semibold tracking-wide uppercase mt-1">{dict.testimonials.role_3}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
