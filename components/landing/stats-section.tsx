import { Dictionary } from "@/i18n/get-dictionary"
import Image from "next/image"

interface StatsSectionProps {
    dict: Dictionary<'common'>;
}

export function StatsSection({ dict }: StatsSectionProps) {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* High Contrast Background */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />

            {/* Texture Overlay */}
            <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="container relative z-10 mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl text-white mb-6">
                        {dict.stats?.title || "Nuestro Impacto"}
                    </h2>
                    <div className="h-1 w-20 bg-white/20 rounded-full" />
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
