import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { i18n } from "@/lib/i18n-config";

import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

function getLocale(request: NextRequest): string | undefined {
    // Negotiator expects plain object so we need to transform headers
    const negotiatorHeaders: Record<string, string> = {};
    request.headers.forEach((value, key) => (negotiatorHeaders[key] = value));

    const locales = Array.from(i18n.locales);

    // Use negotiator and intl-localematcher to get best locale
    let languages = new Negotiator({ headers: negotiatorHeaders }).languages(
        locales,
    );

    const locale = matchLocale(languages, locales, i18n.defaultLocale);

    return locale;
}

export async function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const locale = getLocale(request);

    //await updateSession(request)

    // Lista de rutas públicas (páginas de autenticación)
    const publicPaths = [
        `/${locale}/login`,
        `/${locale}/auth/session-init`,
        `/${locale}/register`,
        `/${locale}/forgot-password`,
        `/${locale}/mfa`,
        `/${locale}/merchant-register`
    ];

    const pathnameIsMissingLocale = i18n.locales.every(
        (loc) => !pathname.startsWith(`/${loc}/`) && pathname !== `/${loc}`
    );

    if (pathnameIsMissingLocale) {
        return NextResponse.redirect(
            new URL(`/${locale}${pathname}`, request.url)
        );
    }

    // const isProtectedPath = !publicPaths.some((path) => pathname.startsWith(path));

    // // Verificar si el usuario está autenticado usando Supabase helpers cookie
    // const hasSupabaseAuth = Boolean(
    //   request.cookies.get('sb-access-token')?.value ||
    //   request.cookies.get('sb-refresh-token')?.value ||
    //   request.cookies.get('supabase-auth-token')?.value ||
    //   request.cookies.get('sb:token')?.value
    // );
    // const isAuthenticated = hasSupabaseAuth;

    // if (isProtectedPath && !isAuthenticated) {
    //   // Redirigir a la página de inicio de sesión si no está autenticado y accede a una ruta protegida
    //   return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
    // }

    return NextResponse.next(); // Permitir que la solicitud continúe
}

export const config = {
    // Matcher que ignora `/_next/`, `/api/` y archivos del folder public
    // y protege todas las rutas que no son de autenticación.
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.mp4$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$|.*\\.ico$|.*\\.webp$|.*\\.avif$|.*\\.woff$|.*\\.woff2$|.*\\.ttf$|.*\\.eot$|.*\\.otf$|.*\\.css$|.*\\.js$|.*\\.map$|.*\\.json$|.*\\.xml$|.*\\.txt$|.*\\.pdf$|.*\\.zip$|.*\\.tar$|.*\\.gz$).*)",
    ],
};