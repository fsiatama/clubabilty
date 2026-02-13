
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center p-4 bg-muted/40">
            {children}
        </div>
    );
}
