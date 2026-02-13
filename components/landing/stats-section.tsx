import { Dictionary } from "@/i18n/get-dictionary"
import Image from "next/image"

interface StatsSectionProps {
    dict: Dictionary<'common'>;
}

export function StatsSection({ dict }: StatsSectionProps) {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://placehold.co/1920x600/1e293b/ffffff/png?text=Impact+Background"
                    alt="Impact Background"
                    fill
                    className="object-cover object-center"
                    unoptimized
                />
                <div className="absolute inset-0 bg-primary/90 mix-blend-multiply" />
            </div>

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl text-white bg-yellow-400 text-black px-6 py-1 transform skew-x-[-10deg] inline-block">
                        <span className="block transform skew-x-[10deg] uppercase">Our impact:</span>
                    </h2>
                </div>

                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
                    <div className="flex flex-col gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                        <span className="text-5xl md:text-6xl font-black text-white drop-shadow-lg">+500</span>
                        <span className="text-lg font-medium text-white/90 uppercase tracking-wide">{dict.stats.students}</span>
                    </div>
                    <div className="flex flex-col gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                        <span className="text-5xl md:text-6xl font-black text-white drop-shadow-lg">+50</span>
                        <span className="text-lg font-medium text-white/90 uppercase tracking-wide">{dict.stats.workshops}</span>
                    </div>
                    <div className="flex flex-col gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                        <span className="text-5xl md:text-6xl font-black text-white drop-shadow-lg">98%</span>
                        <span className="text-lg font-medium text-white/90 uppercase tracking-wide">{dict.stats.satisfaction}</span>
                    </div>
                    <div className="flex flex-col gap-2 p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20">
                        <span className="text-5xl md:text-6xl font-black text-white drop-shadow-lg">+10</span>
                        <span className="text-lg font-medium text-white/90 uppercase tracking-wide">{dict.stats.alliances}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
