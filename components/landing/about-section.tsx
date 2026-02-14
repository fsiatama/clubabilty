import { Dictionary } from "@/i18n/get-dictionary"
import Image from "next/image"

interface AboutSectionProps {
    dict: Dictionary<'common'>;
}

export function AboutSection({ dict }: AboutSectionProps) {
    return (
        <section id="about" className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    {/* <span className="text-sm font-bold tracking-widest text-primary uppercase mb-3">
                        NOSOTROS
                    </span> */}
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-foreground">
                        {dict.about.title}
                    </h2>
                    <div className="h-1.5 w-20 bg-primary rounded-full mt-4 mb-6" />
                </div>

                <div className="grid gap-6 md:grid-cols-4 md:grid-rows-2 h-auto md:h-[600px]">
                    {/* Main Feature - Spans 2 cols, 2 rows */}
                    <div className="group relative overflow-hidden rounded-2xl bg-black md:col-span-2 md:row-span-2 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <Image
                            src="https://placehold.co/800x800/f1f5f9/0f172a/png?text=AI+Workforce"
                            alt={dict.about.card_1_title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                            unoptimized
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                        <div className="absolute bottom-0 w-full p-8 text-white">
                            <h3 className="text-3xl font-bold mb-4">{dict.about.card_1_title}</h3>
                            <p className="text-white/90 text-lg leading-relaxed max-w-md">
                                {dict.about.card_1_desc}
                            </p>
                        </div>
                    </div>

                    {/* Secondary Feature - Spans 2 cols, 1 row */}
                    <div className="group relative overflow-hidden rounded-2xl bg-purple-900 md:col-span-2 md:row-span-1 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 ml-[-20%] mt-[-10%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/30 via-transparent to-transparent animate-pulse-slow"></div>
                        <div className="relative h-full flex flex-col justify-center p-8 z-10">
                            <h3 className="text-2xl font-bold mb-3 text-white flex items-center gap-3">
                                <span className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">🚀</span>
                                {dict.about.card_2_title}
                            </h3>
                            <p className="text-white/80 leading-relaxed">
                                {dict.about.card_2_desc}
                            </p>
                            <Image
                                src="https://placehold.co/400x300/f3e8ff/581c87/png?text=Tech"
                                alt="Tech"
                                width={200}
                                height={150}
                                className="absolute right-0 bottom-0 opacity-20 transform translate-x-10 translate-y-10 rotate-12"
                                unoptimized
                            />
                        </div>
                    </div>

                    {/* Tertiary Feature - Spans 1 col, 1 row */}
                    <div className="group relative overflow-hidden rounded-2xl bg-blue-900 md:col-span-1 md:row-span-1 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <Image
                            src="https://placehold.co/400x400/eff6ff/1e3a8a/png?text=STEM"
                            alt={dict.about.card_3_title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 mix-blend-overlay"
                            unoptimized
                        />
                        <div className="absolute inset-0 bg-blue-900/40" />
                        <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
                            <h3 className="text-xl font-bold mb-2 text-white">{dict.about.card_3_title}</h3>
                            <p className="text-white/80 text-sm">
                                {dict.about.card_3_desc}
                            </p>
                        </div>
                    </div>

                    {/* Decorative / CTA Block - Spans 1 col, 1 row */}
                    <div className="group relative overflow-hidden rounded-2xl bg-yellow-400 md:col-span-1 md:row-span-1 shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center p-6 text-center cursor-pointer">
                        <div className="absolute inset-0 bg-yellow-500/20 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full origin-center"></div>
                        <div className="relative z-10">
                            <span className="text-5xl mb-4 block group-hover:scale-110 transition-transform duration-300">✨</span>
                            <p className="font-bold text-black text-lg">{dict.about.join_movement}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
