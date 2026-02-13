import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CtaSection() {
    return (
        <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">
                    ¿Listo para ser parte del cambio?
                </h2>
                <p className="mx-auto max-w-2xl text-lg opacity-90 mb-10">
                    Tu apoyo nos permite seguir llevando educación tecnológica a quienes más lo necesitan.
                    Únete a nosotros como estudiante, voluntario o donante.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row justify-center">
                    <Button size="lg" variant="secondary" asChild className="text-lg text-primary bg-background hover:bg-background/90 font-bold">
                        <Link href="https://www.clubability.org/dona/">
                            Hacer una Donación
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="text-lg border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent">
                        <Link href="https://www.clubability.org/volunteer/">
                            Ser Voluntario
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
