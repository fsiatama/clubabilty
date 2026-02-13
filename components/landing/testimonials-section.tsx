import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { Dictionary } from "@/i18n/get-dictionary"
import Image from "next/image"

interface TestimonialsSectionProps {
    dict: Dictionary<'common'>;
}

export function TestimonialsSection({ dict }: TestimonialsSectionProps) {
    return (
        <section id="testimonials" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-yellow-400 text-black px-8 py-2 transform rotate-1 inline-block uppercase shadow-lg">
                        {dict.testimonials.title}
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="bg-background border-none shadow-lg relative overflow-visible mt-6">
                        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                            <div className="relative h-20 w-20 rounded-full border-4 border-background overflow-hidden shadow-md">
                                <Image
                                    src="https://placehold.co/150x150/ffecd1/000000/png?text=Maria"
                                    alt="Student"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                        <CardContent className="pt-14 text-center pb-8 px-6">
                            <div className="flex justify-center mb-4">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-6 italic text-lg">
                                "{dict.testimonials.quote_1}"
                            </p>
                            <div>
                                <h4 className="text-xl font-bold text-primary">{dict.testimonials.author_1}</h4>
                                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{dict.testimonials.role_1}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-background border-none shadow-lg relative overflow-visible mt-6">
                        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                            <div className="relative h-20 w-20 rounded-full border-4 border-background overflow-hidden shadow-md">
                                <Image
                                    src="https://placehold.co/150x150/d1fae5/000000/png?text=Carlos"
                                    alt="Parent"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                        <CardContent className="pt-14 text-center pb-8 px-6">
                            <div className="flex justify-center mb-4">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-6 italic text-lg">
                                "{dict.testimonials.quote_2}"
                            </p>
                            <div>
                                <h4 className="text-xl font-bold text-primary">{dict.testimonials.author_2}</h4>
                                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{dict.testimonials.role_2}</p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-background border-none shadow-lg relative overflow-visible mt-6">
                        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                            <div className="relative h-20 w-20 rounded-full border-4 border-background overflow-hidden shadow-md">
                                <Image
                                    src="https://placehold.co/150x150/dbeafe/000000/png?text=Ana"
                                    alt="Student"
                                    fill
                                    className="object-cover"
                                    unoptimized
                                />
                            </div>
                        </div>
                        <CardContent className="pt-14 text-center pb-8 px-6">
                            <div className="flex justify-center mb-4">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                        </svg>
                                    ))}
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-6 italic text-lg">
                                "{dict.testimonials.quote_3}"
                            </p>
                            <div>
                                <h4 className="text-xl font-bold text-primary">{dict.testimonials.author_3}</h4>
                                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{dict.testimonials.role_3}</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
