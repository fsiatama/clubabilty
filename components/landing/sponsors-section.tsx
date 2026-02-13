import Link from "next/link"
import Image from "next/image"
import { Dictionary } from "@/i18n/get-dictionary"
import { LogoCloud, LogoCard } from "@/components/ui/logo-cloud-2"

interface SponsorsSectionProps {
    dict: Dictionary<'common'>;
}

export function SponsorsSection({ dict }: SponsorsSectionProps) {
    // Placeholder sponsors data based on the user's image
    const sponsors = [
        { id: 1, name: "Weber State University", src: "https://placehold.co/300x100/ffffff/000000?text=Weber+State" },
        { id: 2, name: "Google Fiber", src: "https://placehold.co/300x100/ffffff/000000?text=Google+Fiber" },
        { id: 3, name: "Union Pacific", src: "https://placehold.co/300x100/ffffff/000000?text=Union+Pacific" },
        { id: 4, name: "Larry H. & Gail Miller", src: "https://placehold.co/300x100/ffffff/000000?text=Miller+Foundation" },
        { id: 5, name: "Comcast", src: "https://placehold.co/300x100/ffffff/000000?text=Comcast" },
        { id: 6, name: "PROG Dev Center", src: "https://placehold.co/300x100/ffffff/000000?text=PROG+Dev" },
        { id: 7, name: "Podium", src: "https://placehold.co/300x100/ffffff/000000?text=Podium" },
        { id: 8, name: "Intermountain Health", src: "https://placehold.co/300x100/ffffff/000000?text=Intermountain" },
        { id: 9, name: "Salt Lake City", src: "https://placehold.co/300x100/ffffff/000000?text=SLC" },
        { id: 10, name: "Lucid", src: "https://placehold.co/300x100/ffffff/000000?text=Lucid" },
        { id: 11, name: "Rancho Markets", src: "https://placehold.co/300x100/ffffff/000000?text=Rancho" },
        { id: 12, name: "Arts, Culture & Entertainment", src: "https://placehold.co/300x100/ffffff/000000?text=ACE" },
        { id: 13, name: "OneMeta", src: "https://placehold.co/300x100/ffffff/000000?text=OneMeta" },
        { id: 14, name: "JG Foundation", src: "https://placehold.co/300x100/ffffff/000000?text=JG+Foundation" },
        { id: 15, name: "Campos EPC", src: "https://placehold.co/300x100/ffffff/000000?text=Campos+EPC" },
    ]

    return (
        <section className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="mb-6 text-center font-medium text-lg text-muted-foreground tracking-tight md:text-2xl uppercase">
                        {dict.sponsors?.title || "SPONSORS"}
                    </h2>
                </div>

                <LogoCloud>
                    {sponsors.map((sponsor) => (
                        <LogoCard
                            key={sponsor.id}
                            logo={{
                                src: sponsor.src,
                                alt: sponsor.name,
                                width: 150,
                                height: 50
                            }}
                            className="bg-secondary/10 dark:bg-secondary/5 hover:bg-secondary/20 transition-colors"
                        />
                    ))}
                </LogoCloud>
            </div>
        </section>
    )
}
