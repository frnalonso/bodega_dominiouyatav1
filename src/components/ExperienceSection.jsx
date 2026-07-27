import entradaImage from '../assets/food/entrada.png'
import cenaImage from '../assets/food/cena.png'

const ExperienceSection = () => {
    return (
        <section className="w-full bg-wine py-16 text-cream md:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">

                {/* Contenido */}
                <div>
                    <p className="text-sm uppercase tracking-[2px] text-gold">
                        Experiencias Girolo
                    </p>

                    <h2 className="mt-3 text-4xl font-normal leading-tight text-cream md:text-5xl">
                        Visitas guiadas y cenas en la bodega
                    </h2>

                    <p className="mt-5 max-w-xl text-base leading-7 text-cream-muted md:text-lg">
                        Conocé nuestra bodega, descubrí el proceso de elaboración
                        de nuestros vinos y disfrutá una propuesta gastronómica
                        pensada para acompañar cada experiencia.
                    </p>

                    <p className="mt-4 max-w-xl text-base leading-7 text-cream-muted">
                        Las visitas pueden complementarse con una cena que incluye
                        diferentes momentos gastronómicos y vinos seleccionados.
                    </p>

                    <a
                        className="mt-8 inline-flex items-center justify-center border border-gold bg-gold px-6 py-3 text-sm uppercase tracking-[0.72px] text-page transition-colors hover:bg-transparent hover:text-gold"
                        href="/reservas"
                    >
                        Reservar visita
                    </a>
                </div>

                {/* Imágenes orientativas */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="overflow-hidden border border-gold/30">
                        <img
                            className="aspect-4/5 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                            src={entradaImage}
                            alt="Propuesta gastronómica de entrada"
                        />
                    </div>

                    <div className="mt-8 overflow-hidden border border-gold/30 md:mt-12">
                        <img
                            className="aspect-4/5 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                            src={cenaImage}
                            alt="Cena acompañada con vinos de la bodega"
                        />
                    </div>
                </div>

            </div>
        </section>
    )
}

export default ExperienceSection