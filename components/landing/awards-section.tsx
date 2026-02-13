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
        <section className="bg-secondary/30 py-12 md:py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-10">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl bg-primary text-primary-foreground px-8 py-2 w-full max-w-4xl rounded-sm">
                        {"Awards and recognitions:"}
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 items-center justify-items-center">
                    {awards.map((award) => (
                        <div key={award.id} className="relative w-32 h-32 md:w-40 md:h-40 grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-110">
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
