"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
    const [isOpen, setIsOpen] = React.useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            Clubability
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="#programs" className="text-sm font-medium transition-colors hover:text-primary">
                        Programas
                    </Link>
                    <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">
                        Nosotros
                    </Link>
                    <Link href="#testimonials" className="text-sm font-medium transition-colors hover:text-primary">
                        Testimonios
                    </Link>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" asChild>
                            <Link href="https://www.clubability.org/login">Login</Link>
                        </Button>
                        <Button asChild>
                            <Link href="https://www.clubability.org/dona/">Donar</Link>
                        </Button>
                    </div>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="flex items-center p-2 md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden border-t p-4 bg-background">
                    <nav className="flex flex-col gap-4">
                        <Link
                            href="#programs"
                            className="text-sm font-medium transition-colors hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Programas
                        </Link>
                        <Link
                            href="#about"
                            className="text-sm font-medium transition-colors hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Nosotros
                        </Link>
                        <Link
                            href="#testimonials"
                            className="text-sm font-medium transition-colors hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            Testimonios
                        </Link>
                        <div className="flex flex-col gap-2 mt-2">
                            <Button variant="outline" asChild className="w-full justify-start">
                                <Link href="https://www.clubability.org/login">Login</Link>
                            </Button>
                            <Button asChild className="w-full justify-start">
                                <Link href="https://www.clubability.org/dona/">Donar</Link>
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    )
}
