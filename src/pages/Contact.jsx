const Contact = () => {
    return (
        <>
            {/* Encabezado */}
            <section className="bg-surface py-16 text-center text-cream md:py-20">
                <div className="mx-auto max-w-3xl px-4 md:px-6">
                    <p className="text-sm uppercase tracking-[2px] text-gold">
                        Bodega Girolo
                    </p>

                    <h1 className="mt-3 text-5xl leading-tight md:text-6xl lg:text-7xl">
                        Contacto
                    </h1>

                    <p className="mt-5 leading-7 text-cream-muted md:text-lg">
                        Comunicate con nosotros para conocer más sobre nuestros
                        vinos, visitas guiadas y experiencias gastronómicas.
                    </p>
                </div>
            </section>

            {/* Información y formulario */}
            <section className="bg-page py-16 text-cream md:py-20 lg:py-24">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-20">

                    {/* Datos de contacto */}
                    <div>
                        <p className="text-sm uppercase tracking-[2px] text-gold">
                            Visítanos
                        </p>

                        <h2 className="mt-3 text-4xl leading-tight md:text-5xl">
                            Estamos para ayudarte
                        </h2>

                        <p className="mt-5 max-w-xl leading-7 text-cream-muted">
                            Escribinos para recibir información sobre
                            disponibilidad, reservas, degustaciones y cenas en
                            la bodega.
                        </p>

                        <div className="mt-10 space-y-7">
                            <div>
                                <h3 className="text-xl text-gold">
                                    Dirección
                                </h3>

                                <p className="mt-2 leading-7 text-cream-muted">
                                    Tunuyán, Mendoza
                                    <br />
                                    Argentina
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl text-gold">
                                    Teléfono
                                </h3>

                                <a
                                    className="mt-2 inline-block text-cream-muted hover:text-gold"
                                    href="tel:+5492611234567"
                                >
                                    +54 9 261 123 4567
                                </a>
                            </div>

                            <div>
                                <h3 className="text-xl text-gold">
                                    Correo electrónico
                                </h3>

                                <a
                                    className="mt-2 inline-block text-cream-muted hover:text-gold"
                                    href="mailto:info@girolo.com"
                                >
                                    info@girolo.com
                                </a>
                            </div>

                            <div>
                                <h3 className="text-xl text-gold">
                                    Horarios
                                </h3>

                                <p className="mt-2 leading-7 text-cream-muted">
                                    Lunes a sábado
                                    <br />
                                    De 10:00 a 20:00
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Formulario */}
                    <div className="border border-gold/20 bg-surface p-6 md:p-8">
                        <h2 className="text-3xl md:text-4xl">
                            Envianos un mensaje
                        </h2>

                        <form className="mt-8 space-y-6">
                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="name"
                                >
                                    Nombre
                                </label>

                                <input
                                    className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none placeholder:text-cream-muted/50 focus:border-gold"
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Tu nombre"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="email"
                                >
                                    Correo electrónico
                                </label>

                                <input
                                    className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none placeholder:text-cream-muted/50 focus:border-gold"
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="correo@ejemplo.com"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="subject"
                                >
                                    Asunto
                                </label>

                                <input
                                    className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none placeholder:text-cream-muted/50 focus:border-gold"
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    placeholder="Motivo de la consulta"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="message"
                                >
                                    Mensaje
                                </label>

                                <textarea
                                    className="min-h-36 w-full resize-y border border-gold/30 bg-page px-4 py-3 text-cream outline-none placeholder:text-cream-muted/50 focus:border-gold"
                                    id="message"
                                    name="message"
                                    placeholder="Escribí tu consulta"
                                    required
                                />
                            </div>

                            <button
                                className="inline-flex w-full items-center justify-center border border-gold bg-gold px-6 py-3 text-sm uppercase tracking-wide text-page hover:bg-transparent hover:text-gold md:w-auto"
                                type="submit"
                            >
                                Enviar mensaje
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Contact