import { BrainCircuit, Heart, Lightbulb } from "lucide-react"

export function AboutSection() {
    return (
        <section id="about" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Nuestra Misión
                    </h2>
                    <p className="mt-4 max-w-3xl text-muted-foreground md:text-xl">
                        Clubability nació con el propósito de cerrar la brecha digital y de género en la tecnología.
                        Creemos que la educación en Inteligencia Artificial debe ser accesible para todos, sin importar su origen o situación económica.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
                        <div className="p-3 bg-primary/10 rounded-full mb-4">
                            <BrainCircuit className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Educación en IA</h3>
                        <p className="text-muted-foreground">
                            Enseñamos conceptos complejos de IA de manera sencilla y práctica.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
                        <div className="p-3 bg-purple-100 rounded-full mb-4">
                            <Heart className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Inclusión Total</h3>
                        <p className="text-muted-foreground">
                            Programas diseñados específicamente para niños con diversas habilidades y sus madres.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center p-6 bg-background rounded-xl shadow-sm border">
                        <div className="p-3 bg-blue-100 rounded-full mb-4">
                            <Lightbulb className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Futuro Brillante</h3>
                        <p className="text-muted-foreground">
                            Preparamos a nuestros estudiantes para las carreras del mañana.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
