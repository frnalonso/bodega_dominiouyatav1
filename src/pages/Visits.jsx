import vineyardImage from "../assets/visits/vineyard.png"
import productionImage from "../assets/visits/production.png"
import barrelsImage from "../assets/visits/barrels.png"
import tastingImage from "../assets/visits/tasting.png"

const places = [
    {
        id: 1,
        title: "Los viñedos",
        description:
            "El recorrido comienza en el origen de nuestros vinos, conociendo la tierra y las variedades cultivadas.",
        image: vineyardImage,
    },
    {
        id: 2,
        title: "Sala de elaboración",
        description:
            "Un espacio para descubrir cómo la uva se transforma y conocer las principales etapas de producción.",
        image: productionImage,
    },
    {
        id: 3,
        title: "Sala de barricas",
        description:
            "El lugar donde nuestros vinos descansan y desarrollan su carácter, aroma y complejidad.",
        image: barrelsImage,
    },
    {
        id: 4,
        title: "Espacio de degustación",
        description:
            "El recorrido finaliza compartiendo una selección de vinos en un ambiente cálido y tranquilo.",
        image: tastingImage,
    },
]

const Visits = () => {
    return (
        <>
            {/* Encabezado */}
            <section className="bg-surface py-16 text-center text-cream md:py-20">
                <div className="mx-auto max-w-3xl px-4 md:px-6">
                    <p className="text-sm uppercase tracking-[2px] text-gold">
                        Conocé Girolo
                    </p>

                    <h1 className="mt-3 text-5xl leading-tight md:text-6xl lg:text-7xl">
                        Visitas a la bodega
                    </h1>

                    <p className="mt-5 leading-7 text-cream-muted md:text-lg">
                        Un recorrido por nuestros espacios para conocer de cerca
                        el origen, la elaboración y la guarda de nuestros vinos.
                    </p>
                </div>
            </section>

            {/* Recorrido */}
            <section className="bg-page py-16 text-cream md:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 md:px-6">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        {places.map((place) => (
                            <article
                                className="overflow-hidden border border-gold/20 bg-surface"
                                key={place.id}
                            >
                                <div className="h-64 overflow-hidden md:h-80">
                                    <img
                                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                                        src={place.image}
                                        alt={place.title}
                                    />
                                </div>

                                <div className="p-6">
                                    <h2 className="text-2xl text-gold md:text-3xl">
                                        {place.title}
                                    </h2>

                                    <p className="mt-4 leading-7 text-cream-muted">
                                        {place.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export default Visits