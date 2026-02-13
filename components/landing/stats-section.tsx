export function StatsSection() {
    return (
        <section className="py-16 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
                    <div className="flex flex-col gap-1">
                        <span className="text-4xl font-bold tracking-tighter sm:text-5xl">+500</span>
                        <span className="text-sm font-medium opacity-90">Estudiantes Graduados</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-4xl font-bold tracking-tighter sm:text-5xl">+50</span>
                        <span className="text-sm font-medium opacity-90">Talleres Impartidos</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-4xl font-bold tracking-tighter sm:text-5xl">98%</span>
                        <span className="text-sm font-medium opacity-90">Satisfacción</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-4xl font-bold tracking-tighter sm:text-5xl">+10</span>
                        <span className="text-sm font-medium opacity-90">Alianzas Estratégicas</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
