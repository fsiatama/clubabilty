"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { CtaButton } from "@/components/landing/cta-button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Dictionary } from "@/i18n/get-dictionary"

interface SiteHeaderProps {
    dict: Dictionary<'common'>;
}

export function SiteHeader({ dict }: SiteHeaderProps) {
    const [isOpen, setIsOpen] = React.useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center space-x-2">
                        <Image
                            src="/logo.png"
                            alt="Clubability Logo"
                            width={150}
                            height={50}
                            className="h-12 w-auto object-contain"
                            priority

                        />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-6">
                    <Link href="#programs" className="text-sm font-medium transition-colors hover:text-primary">
                        {dict.header.programs}
                    </Link>
                    <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">
                        {dict.header.about}
                    </Link>
                    <Link href="#testimonials" className="text-sm font-medium transition-colors hover:text-primary">
                        {dict.header.testimonials}
                    </Link>
                    <div className="flex items-center gap-2">
                        <CtaButton variant="ghost" asChild>
                            <Link href="/sign-in">{dict.header.login}</Link>
                        </CtaButton>
                        <CtaButton asChild>
                            <Link href="https://www.clubability.org/dona/">{dict.header.donate}</Link>
                        </CtaButton>
                        <LanguageSwitcher />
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
                            {dict.header.programs}
                        </Link>
                        <Link
                            href="#about"
                            className="text-sm font-medium transition-colors hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            {dict.header.about}
                        </Link>
                        <Link
                            href="#testimonials"
                            className="text-sm font-medium transition-colors hover:text-primary"
                            onClick={() => setIsOpen(false)}
                        >
                            {dict.header.testimonials}
                        </Link>
                        <div className="flex flex-col gap-2 mt-2">
                            <CtaButton variant="outline" asChild className="w-full justify-start">
                                <Link href="https://www.clubability.org/login">{dict.header.login}</Link>
                            </CtaButton>
                            <CtaButton asChild className="w-full justify-start">
                                <Link href="https://www.clubability.org/dona/">{dict.header.donate}</Link>
                            </CtaButton>
                            <div className="flex justify-start px-2 py-2">
                                <LanguageSwitcher />
                            </div>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    )
}
