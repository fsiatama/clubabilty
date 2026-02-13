import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-background py-20 md:py-32 lg:py-40">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 mb-8">
                        🚀 Nueva Cohorte Febrero 2026
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl">
                        Empoderando a las futuras generaciones con{" "}
                        <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            Inteligencia Artificial
                        </span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                        Clubability es una organización sin fines de lucro dedicada a enseñar IA y programación a niños y madres de comunidades subrepresentadas.
                    </p>
                    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                        <Button size="lg" asChild className="gap-2 text-lg">
                            <Link href="#programs">
                                Ver Programas <ArrowRight className="h-4 w-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild className="text-lg">
                            <Link href="https://www.clubability.org/dona/">
                                Hacer una Donación
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Abstract Background Elements */}
            <div className="absolute top-1/2 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
            <div className="absolute top-0 right-0 -z-10 h-[300px] w-[300px] bg-purple-500/10 blur-[100px]" />
            <div className="absolute bottom-0 left-0 -z-10 h-[300px] w-[300px] bg-blue-500/10 blur-[100px]" />
        </section>
    )
}
