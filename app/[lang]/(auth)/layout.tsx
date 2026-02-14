import { ReactNode } from "react";
import Image from "next/image";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
            <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                {children}
            </div>
            <div className="hidden lg:block relative bg-muted h-full w-full overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Authentication Background"
                    fill
                    className="object-cover"
                    priority
                    unoptimized // Using Unsplash URL directly
                />
                <div className="absolute inset-0 bg-black/10" /> {/* Subtle overlay */}
            </div>
        </div>
    );
}
