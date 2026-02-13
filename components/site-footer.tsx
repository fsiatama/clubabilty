import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export function SiteFooter() {
    return (
        <footer className="w-full border-t bg-muted/40 py-12 md:py-16 lg:py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                Clubability
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground w-full max-w-xs">
                            Empoderando a la comunidad a través de la educación en tecnología e inteligencia artificial.
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <h3 className="text-lg font-semibold">Programas</h3>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            AI para Niños
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            Tecnología para Madres
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            Summer Camps
                        </Link>
                    </div>
                    <div className="grid gap-2">
                        <h3 className="text-lg font-semibold">Legal</h3>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            Privacidad
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            Términos
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            Política de Cookies
                        </Link>
                    </div>
                    <div className="grid gap-2">
                        <h3 className="text-lg font-semibold">Síguenos</h3>
                        <div className="flex gap-4">
                            <Link href="https://facebook.com/clubability" target="_blank" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                                <span className="sr-only">Facebook</span>
                            </Link>
                            <Link href="https://instagram.com/clubability" target="_blank" className="text-muted-foreground hover:text-primary">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="https://linkedin.com/company/clubability" target="_blank" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                            <Link href="https://twitter.com/clubability" target="_blank" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4">
                            © {new Date().getFullYear()} Clubability. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
