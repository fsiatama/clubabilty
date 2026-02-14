
'use server'

import { login, signup } from '@/lib/server-actions/auth-actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/lib/i18n-config'


interface LangPageProps {
    params: Promise<{
        lang: Locale;
    }>;
}

export default async function LoginPage({ params }: LangPageProps) {
    const { lang } = await params;
    const dict = await getDictionary(lang, 'auth')

    return (
        <div className="mx-auto grid w-full max-w-[400px] gap-8">
            <div className="grid gap-2 text-left">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                    {dict.sign_in.title}
                </h1>
                <p className="text-muted-foreground text-lg">
                    {dict.sign_in.description}
                </p>
            </div>
            <form className="grid gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="email">{dict.sign_in.email_label}</Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={dict.sign_in.email_placeholder}
                        required
                        className="h-12 rounded-xl"
                    />
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password">{dict.sign_in.password_label}</Label>
                        <Link
                            href="/forgot-password"
                            className="text-sm font-medium text-primary hover:underline"
                        >
                            {dict.sign_in.forgot_password}
                        </Link>
                    </div>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        required
                        className="h-12 rounded-xl"
                    />
                </div>
                <div className="flex flex-col gap-4 mt-2">
                    <Button formAction={login} className="w-full h-12 rounded-full text-base font-semibold shadow-md active:scale-95 transition-transform">
                        {dict.sign_in.submit}
                    </Button>
                    <Button formAction={signup} variant="ghost" className="w-full h-12 rounded-full text-base font-medium hover:bg-transparent hover:underline text-muted-foreground">
                        {dict.sign_in.no_account}
                    </Button>
                </div>
            </form>
        </div>
    )
}
