import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"
import { Dictionary } from "@/i18n/get-dictionary"

interface SiteFooterProps {
    dict: Dictionary<'common'>;
}

export function SiteFooter({ dict }: SiteFooterProps) {
    return (
        <footer className="w-full border-t bg-muted/40 py-12 md:py-16 lg:py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div className="flex flex-col gap-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <Image
                                src="/logo.png"
                                alt="Clubability Logo"
                                width={150}
                                height={50}
                                className="h-12 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-sm text-muted-foreground w-full max-w-xs">
                            {dict.footer.description}
                        </p>
                    </div>
                    <div className="grid gap-2">
                        <h3 className="text-lg font-semibold">{dict.footer.programs}</h3>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            {dict.footer.programs_ai_kids || "AI para Niños"}
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            {dict.footer.programs_tech_moms || "Tecnología para Madres"}
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            {dict.footer.programs_summer_camps || "Summer Camps"}
                        </Link>
                    </div>
                    <div className="grid gap-2">
                        <h3 className="text-lg font-semibold">{dict.footer.legal}</h3>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            {dict.footer.privacy}
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            {dict.footer.terms}
                        </Link>
                        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                            {dict.footer.cookies}
                        </Link>
                    </div>
                    <div className="grid gap-2">
                        <h3 className="text-lg font-semibold">{dict.footer.follow}</h3>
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
                            © {new Date().getFullYear()} {dict.footer.copyright}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
