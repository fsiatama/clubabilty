import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Lo Que Dicen Nuestros Estudiantes
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="bg-background">
                        <CardContent className="pt-6">
                            <Quote className="h-8 w-8 text-primary/20 mb-4" />
                            <p className="text-muted-foreground mb-4">
                                "Clubability me abrió las puertas al mundo de la tecnología. Nunca pensé que podría programar una IA a mi edad."
                            </p>
                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-full bg-gray-200" />
                                <div>
                                    <p className="font-semibold">Sofía R.</p>
                                    <p className="text-xs text-muted-foreground">Estudiante, 12 años</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-background">
                        <CardContent className="pt-6">
                            <Quote className="h-8 w-8 text-primary/20 mb-4" />
                            <p className="text-muted-foreground mb-4">
                                "Gracias a las clases para madres, ahora puedo ayudar a mis hijos con sus tareas y tengo mi propio emprendimiento."
                            </p>
                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-full bg-gray-200" />
                                <div>
                                    <p className="font-semibold">María G.</p>
                                    <p className="text-xs text-muted-foreground">Madre Emprendedora</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-background">
                        <CardContent className="pt-6">
                            <Quote className="h-8 w-8 text-primary/20 mb-4" />
                            <p className="text-muted-foreground mb-4">
                                "El impacto que Clubability tiene en la comunidad es inmedible. Están creando el futuro."
                            </p>
                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-full bg-gray-200" />
                                <div>
                                    <p className="font-semibold">Carlos M.</p>
                                    <p className="text-xs text-muted-foreground">Voluntario</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
