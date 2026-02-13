import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";

export type Logo = {
    src: string;
    alt: string;
    width?: number;
    height?: number;
};

type LogoCloudProps = React.ComponentProps<"div">;

export function LogoCloud({ className, children, ...props }: LogoCloudProps) {
    return (
        <div
            className={cn(
                "relative grid grid-cols-2 border-x md:grid-cols-4",
                className
            )}
            {...props}
        >
            <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t" />
            {children}
            <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b" />
        </div>
    );
}

export type LogoCardProps = React.ComponentProps<"div"> & {
    logo: Logo;
};

export function LogoCard({ logo, className, children, ...props }: LogoCardProps) {
    return (
        <div
            className={cn(
                "flex items-center justify-center bg-background px-4 py-8 md:p-8 relative",
                className
            )}
            {...props}
        >
            <img
                alt={logo.alt}
                className="pointer-events-none h-8 w-auto select-none md:h-12 dark:brightness-0 dark:invert object-contain"
                src={logo.src}
                width={logo.width || "auto"}
                height={logo.height || "auto"}
            />
            {children}
        </div>
    );
}
