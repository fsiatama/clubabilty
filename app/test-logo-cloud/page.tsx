
import { LogoCloud, LogoCard } from "@/components/ui/logo-cloud-2";
import { PlusIcon } from "lucide-react";

export default function DemoOne() {
    return (
        <div className="min-h-screen w-full place-content-center px-4 bg-background">
            <section className="relative mx-auto grid max-w-3xl">
                <h2 className="mb-6 text-center font-medium text-lg text-muted-foreground tracking-tight md:text-2xl">
                    Companies we{" "}
                    <span className="font-semibold text-primary">collaborate</span> with.
                </h2>

                <LogoCloud>
                    <LogoCard
                        className="bg-secondary dark:bg-secondary/30"
                        logo={{
                            src: "https://svgl.app/library/nvidia-wordmark-light.svg",
                            alt: "Nvidia Logo",
                        }}
                    >
                        <PlusIcon className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-foreground" strokeWidth={1} />
                    </LogoCard>

                    <LogoCard
                        className=""
                        logo={{
                            src: "https://svgl.app/library/supabase_wordmark_light.svg",
                            alt: "Supabase Logo",
                        }}
                    />

                    <LogoCard
                        className="md:bg-secondary dark:md:bg-secondary/30"
                        logo={{
                            src: "https://svgl.app/library/github_wordmark_light.svg",
                            alt: "GitHub Logo",
                        }}
                    >
                        <PlusIcon className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-foreground" strokeWidth={1} />
                        <PlusIcon className="-bottom-[12.5px] -left-[12.5px] absolute z-10 hidden size-6 md:block text-foreground" strokeWidth={1} />
                    </LogoCard>

                    <LogoCard
                        className="bg-secondary md:bg-background dark:bg-secondary/30 md:dark:bg-background"
                        logo={{
                            src: "https://svgl.app/library/openai_wordmark_light.svg",
                            alt: "OpenAI Logo",
                        }}
                    />

                    <LogoCard
                        className="bg-secondary md:bg-background dark:bg-secondary/30 md:dark:bg-background"
                        logo={{
                            src: "https://svgl.app/library/turso-wordmark-light.svg",
                            alt: "Turso Logo",
                        }}
                    >
                        <PlusIcon className="-right-[12.5px] -bottom-[12.5px] md:-left-[12.5px] absolute z-10 size-6 md:hidden text-foreground" strokeWidth={1} />
                    </LogoCard>

                    <LogoCard
                        className="bg-background md:bg-secondary dark:md:bg-secondary/30"
                        logo={{
                            src: "https://svgl.app/library/clerk-wordmark-light.svg",
                            alt: "Clerk Logo",
                        }}
                    />

                    <LogoCard
                        className=""
                        logo={{
                            src: "https://svgl.app/library/claude-ai-wordmark-icon_light.svg",
                            alt: "Claude AI Logo",
                        }}
                    />

                    <LogoCard
                        className="bg-secondary dark:bg-secondary/30"
                        logo={{
                            src: "https://svgl.app/library/vercel_wordmark.svg",
                            alt: "Vercel Logo",
                        }}
                    />
                </LogoCloud>
            </section>
        </div>
    );
}
