import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, User, Sun } from "lucide-react"

export function ProgramsSection() {
    return (
        <section id="programs" className="py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Nuestros Programas
                    </h2>
                    <p className="mt-4 max-w-2xl text-muted-foreground md:text-xl">
                        Ofrecemos rutas de aprendizaje adaptadas a diferentes edades y necesidades.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* AI for Kids */}
                    <Card className="flex flex-col">
                        <CardHeader>
                            <div className="p-2 w-fit bg-primary/10 rounded-lg mb-4">
                                <Bot className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle>AI para Niños</CardTitle>
                            <CardDescription>
                                Descubre el mundo de la programación y la robótica.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                                <li>Introducción a Python</li>
                                <li>Robótica básica</li>
                                <li>Proyectos creativos con IA</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href="#">Ver Detalles</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Technology for Moms */}
                    <Card className="flex flex-col">
                        <CardHeader>
                            <div className="p-2 w-fit bg-purple-100 rounded-lg mb-4">
                                <User className="h-6 w-6 text-purple-600" />
                            </div>
                            <CardTitle>Tecnología para Madres</CardTitle>
                            <CardDescription>
                                Empodérate con nuevas habilidades digitales.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                                <li>Herramientas de productividad</li>
                                <li>Introducción a la programación</li>
                                <li>Emprendimiento digital</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button asChild variant="secondary" className="w-full">
                                <Link href="#">Ver Detalles</Link>
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Summer Camps */}
                    <Card className="flex flex-col">
                        <CardHeader>
                            <div className="p-2 w-fit bg-yellow-100 rounded-lg mb-4">
                                <Sun className="h-6 w-6 text-yellow-600" />
                            </div>
                            <CardTitle>Summer Camps</CardTitle>
                            <CardDescription>
                                Diversión y aprendizaje intensivo durante el verano.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                                <li>Talleres prácticos</li>
                                <li>Trabajo en equipo</li>
                                <li>Demostraciones finales</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button asChild variant="outline" className="w-full">
                                <Link href="#">Ver Detalles</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
    )
}
