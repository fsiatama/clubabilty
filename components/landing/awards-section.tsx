import Image from "next/image"
import { Dictionary } from "@/i18n/get-dictionary"

interface AwardsSectionProps {
    dict: Dictionary<'common'>;
}

export function AwardsSection({ dict }: AwardsSectionProps) {
    // Placeholder awards data
    const awards = [
        { id: 1, name: "Governor's Medal", src: "https://placehold.co/300x300/e2e8f0/1e293b?text=Governor's+Medal" },
        { id: 2, name: "UN Action Awards", src: "https://placehold.co/300x300/e2e8f0/1e293b?text=UN+Award" },
        { id: 3, name: "Women Tech Council", src: "https://placehold.co/300x300/e2e8f0/1e293b?text=Women+Tech" },
        { id: 4, name: "Tumi USA Award", src: "https://placehold.co/300x300/e2e8f0/1e293b?text=Tumi+Award" },
        { id: 5, name: "Utah Living Color", src: "https://placehold.co/300x300/e2e8f0/1e293b?text=Living+Color" },
    ]

    return (
        <section className="bg-background py-24 border-b border-border/40">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase mb-4">
                        {dict.awards?.label || "Reconocimientos"}
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight md:text-5xl text-foreground mb-6">
                        {dict.awards?.title || "Premios y Reconocimientos"}
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 items-center justify-items-center opacity-60 hover:opacity-100 transition-opacity duration-700">
                    {awards.map((award) => (
                        <div key={award.id} className="relative w-28 h-28 md:w-40 md:h-40 grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-105 cursor-pointer">
                            <Image
                                src={award.src}
                                alt={award.name}
                                fill
                                className="object-contain"
                                unoptimized
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
