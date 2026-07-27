import WineCard from "../components/WineCard"
import wines from "../services/wines"

const Wines = () => {
    return (
        <>
            {/* Encabezado */}
            <section className="bg-surface py-16 text-center text-cream md:py-20">
                <div className="mx-auto max-w-3xl px-4 md:px-6">
                    <p className="text-sm uppercase tracking-[2px] text-gold">
                        Bodega Girolo
                    </p>

                    <h1 className="mt-3 text-5xl leading-tight md:text-6xl lg:text-7xl">
                        Nuestros vinos
                    </h1>

                    <p className="mt-5 leading-7 text-cream-muted md:text-lg">
                        Vinos elaborados con dedicación, identidad y respeto por
                        el carácter de nuestra tierra.
                    </p>
                </div>
            </section>

            {/* Listado de vinos */}
            <section className="bg-page py-16 text-cream md:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 md:px-6">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {wines.map((wine) => (
                            <WineCard
                                key={wine.id}
                                {...wine}
                            />
                        ))}
                    </div>
                </div>
            </section>
           
        </>
    )
}

export default Wines