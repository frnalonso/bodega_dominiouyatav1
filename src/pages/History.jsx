import { Link } from "react-router-dom"
import historyImage from "../assets/historia/history.png"

const History = () => {
    return (
        <>
            {/* Encabezado */}
            <section className="relative h-80 overflow-hidden md:h-96">
                <img
                    className="absolute inset-0 h-full w-full object-cover"
                    src={historyImage}
                    alt="Historia de Bodega Girolo"
                />

                <div className="absolute inset-0 bg-page/65"></div>

                <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-center px-4 text-center md:px-6">
                    <div>
                        <p className="text-sm uppercase tracking-[2px] text-gold">
                            Bodega Girolo
                        </p>

                        <h1 className="mt-3 text-5xl text-cream md:text-6xl lg:text-7xl">
                            Nuestra historia
                        </h1>
                    </div>
                </div>
            </section>

            {/* Historia principal */}
            <section className="bg-page py-16 text-cream md:py-20 lg:py-24">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
                    <div className="overflow-hidden border border-gold/20">
                        <img
                            className="h-100 w-full object-cover md:h-125"
                            src={historyImage}
                            alt="Bodega Girolo y su entorno"
                        />
                    </div>

                    <div>
                        <p className="text-sm uppercase tracking-[2px] text-gold">
                            Nuestro origen
                        </p>

                        <h2 className="mt-3 text-4xl leading-tight text-cream md:text-5xl">
                            Una historia que nace de la tierra
                        </h2>

                        <p className="mt-6 leading-7 text-cream-muted md:text-lg">
                            Girolo nace del vínculo con la tierra, la tradición y
                            el deseo de crear vinos con una identidad propia.
                            Cada etapa de nuestro trabajo refleja dedicación,
                            respeto por el origen y pasión por compartir lo que
                            hacemos.
                        </p>

                        <p className="mt-4 leading-7 text-cream-muted md:text-lg">
                            Con el paso del tiempo, la bodega se transformó
                            también en un lugar de encuentro. Las visitas
                            guiadas, las degustaciones y las cenas permiten que
                            cada persona conozca nuestra historia a través de los
                            vinos y la gastronomía.
                        </p>
                    </div>
                </div>
            </section>

            {/* Valores */}
            <section className="bg-surface py-16 text-cream md:py-20">
                <div className="mx-auto max-w-7xl px-4 md:px-6">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm uppercase tracking-[2px] text-gold">
                            Nuestra esencia
                        </p>

                        <h2 className="mt-3 text-4xl leading-tight md:text-5xl">
                            Lo que nos representa
                        </h2>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        <article className="border border-gold/20 p-6 text-center">
                            <h3 className="text-2xl text-gold">
                                Tradición
                            </h3>

                            <p className="mt-4 leading-7 text-cream-muted">
                                Conservamos el valor de los procesos, los
                                conocimientos y la dedicación transmitida con el
                                tiempo.
                            </p>
                        </article>

                        <article className="border border-gold/20 p-6 text-center">
                            <h3 className="text-2xl text-gold">
                                Tierra
                            </h3>

                            <p className="mt-4 leading-7 text-cream-muted">
                                Nuestros vinos expresan el carácter del lugar
                                donde nacen y el cuidado puesto en cada detalle.
                            </p>
                        </article>

                        <article className="border border-gold/20 p-6 text-center">
                            <h3 className="text-2xl text-gold">
                                Experiencia
                            </h3>

                            <p className="mt-4 leading-7 text-cream-muted">
                                Abrimos las puertas de la bodega para compartir
                                vinos, gastronomía y momentos especiales.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            {/* Llamado a la acción */}
            <section className="bg-wine py-16 text-center text-cream">
                <div className="mx-auto max-w-3xl px-4 md:px-6">
                    <h2 className="text-4xl md:text-5xl">
                        Conocé nuestra historia en persona
                    </h2>

                    <p className="mt-5 leading-7 text-cream-muted md:text-lg">
                        Visitá la bodega y descubrí nuestros vinos, nuestros
                        espacios y nuestra propuesta gastronómica.
                    </p>

                    <Link
                        className="mt-8 inline-flex items-center justify-center border border-gold bg-gold px-6 py-3 text-sm uppercase tracking-[0.72px] text-page hover:bg-transparent hover:text-gold"
                        to="/reservas"
                    >
                        Reservar visita
                    </Link>
                </div>
            </section>
        </>
    )
}

export default History