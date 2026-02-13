import Link from "next/link"
import Image from "next/image"
import { Dictionary } from "@/i18n/get-dictionary"

interface SponsorsSectionProps {
    dict: Dictionary<'common'>;
}

export function SponsorsSection({ dict }: SponsorsSectionProps) {
    // Placeholder sponsors data based on the user's image
    const sponsors = [
        { id: 1, name: "Weber State University", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Weber+State" },
        { id: 2, name: "Google Fiber", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Google+Fiber" },
        { id: 3, name: "Union Pacific", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Union+Pacific" },
        { id: 4, name: "Larry H. & Gail Miller", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Miller+Foundation" },
        { id: 5, name: "Comcast", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Comcast" },
        { id: 6, name: "PROG Dev Center", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=PROG+Dev" },
        { id: 7, name: "Podium", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Podium" },
        { id: 8, name: "Intermountain Health", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Intermountain" },
        { id: 9, name: "Salt Lake City", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=SLC" },
        { id: 10, name: "Lucid", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Lucid" },
        { id: 11, name: "Rancho Markets", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Rancho" },
        { id: 12, name: "Arts, Culture & Entertainment", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=ACE" },
        { id: 13, name: "OneMeta", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=OneMeta" },
        { id: 14, name: "JG Foundation", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=JG+Foundation" },
        { id: 15, name: "Campos EPC", src: "https://placehold.co/300x100/e2e8f0/1e293b?text=Campos+EPC" },
    ]

    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl bg-yellow-400 text-black px-12 py-2 w-full max-w-5xl uppercase shadow-md">
                        {dict.sponsors?.title || "Sponsors:"}
                    </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center opacity-80">
                    {sponsors.map((sponsor) => (
                        <div key={sponsor.id} className="relative w-40 h-20 md:w-48 md:h-24 grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-105 cursor-pointer opacity-70 hover:opacity-100">
                            <Image
                                src={sponsor.src}
                                alt={sponsor.name}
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
