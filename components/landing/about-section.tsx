import { Dictionary } from "@/i18n/get-dictionary"
import Image from "next/image"

interface AboutSectionProps {
    dict: Dictionary<'common'>;
}

export function AboutSection({ dict }: AboutSectionProps) {
    return (
        <section id="about" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-yellow-400 text-black px-8 py-2 uppercase shadow-md">
                        {dict.about.title}
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    <div className="group relative overflow-hidden rounded-xl bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="relative h-64 w-full">
                            <Image
                                src="https://placehold.co/600x600/f1f5f9/0f172a/png?text=AI+Workforce"
                                alt={dict.about.card_1_title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 w-full p-6 text-white text-center">
                            <h3 className="text-2xl font-bold mb-2 text-white">{dict.about.card_1_title}</h3>
                            <p className="text-white/90 text-sm leading-relaxed">
                                {dict.about.card_1_desc}
                            </p>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-xl bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="relative h-64 w-full">
                            <Image
                                src="https://placehold.co/600x600/f3e8ff/581c87/png?text=Tech+for+All"
                                alt={dict.about.card_2_title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 w-full p-6 text-white text-center">
                            <h3 className="text-2xl font-bold mb-2 text-white">{dict.about.card_2_title}</h3>
                            <p className="text-white/90 text-sm leading-relaxed">
                                {dict.about.card_2_desc}
                            </p>
                        </div>
                    </div>

                    <div className="group relative overflow-hidden rounded-xl bg-background shadow-lg hover:shadow-xl transition-all duration-300">
                        <div className="relative h-64 w-full">
                            <Image
                                src="https://placehold.co/600x600/eff6ff/1e3a8a/png?text=STEM+Careers"
                                alt={dict.about.card_3_title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                unoptimized
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 w-full p-6 text-white text-center">
                            <h3 className="text-2xl font-bold mb-2 text-white">{dict.about.card_3_title}</h3>
                            <p className="text-white/90 text-sm leading-relaxed">
                                {dict.about.card_3_desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
