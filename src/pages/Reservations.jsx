const Reservations = () => {
    const handleSubmit = (event) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const name = formData.get("name")
        const date = formData.get("date")
        const people = formData.get("people")
        const experience = formData.get("experience")
        const message = formData.get("message")

        const whatsappMessage = `
Hola, quiero realizar una reserva en Bodega Girolo.

Nombre: ${name}
Fecha: ${date}
Cantidad de personas: ${people}
Experiencia: ${experience}
Consulta adicional: ${message || "Sin comentarios"}
        `.trim()

        const phoneNumber = "542634760709"

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
            whatsappMessage
        )}`

        window.open(whatsappUrl, "_blank", "noopener,noreferrer")
    }

    const today = new Date().toISOString().split("T")[0]

    return (
        <>
            {/* Encabezado */}
            <section className="bg-surface py-16 text-center text-cream md:py-20">
                <div className="mx-auto max-w-3xl px-4 md:px-6">
                    <p className="text-sm uppercase tracking-[2px] text-gold">
                        Experiencias Girolo
                    </p>

                    <h1 className="mt-3 text-5xl leading-tight md:text-6xl lg:text-7xl">
                        Reservas
                    </h1>

                    <p className="mt-5 leading-7 text-cream-muted md:text-lg">
                        Completá tus datos y continuá la reserva directamente
                        por WhatsApp.
                    </p>
                </div>
            </section>

            {/* Formulario */}
            <section className="bg-page py-16 text-cream md:py-20 lg:py-24">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-20">

                    {/* Información */}
                    <div>
                        <p className="text-sm uppercase tracking-[2px] text-gold">
                            Planificá tu visita
                        </p>

                        <h2 className="mt-3 text-4xl leading-tight md:text-5xl">
                            Viví una experiencia en la bodega
                        </h2>

                        <p className="mt-5 max-w-xl leading-7 text-cream-muted md:text-lg">
                            Podés consultar disponibilidad para visitas guiadas,
                            degustaciones y cenas. Una vez enviado el formulario,
                            continuaremos la coordinación por WhatsApp.
                        </p>

                        <div className="mt-10 space-y-6 border-l border-gold/30 pl-6">
                            <div>
                                <h3 className="text-xl text-gold">
                                    Visitas guiadas
                                </h3>

                                <p className="mt-2 leading-7 text-cream-muted">
                                    Recorrido por la bodega y presentación del
                                    proceso de elaboración.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl text-gold">
                                    Degustaciones
                                </h3>

                                <p className="mt-2 leading-7 text-cream-muted">
                                    Selección de vinos para descubrir sus aromas,
                                    sabores y características.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl text-gold">
                                    Cenas
                                </h3>

                                <p className="mt-2 leading-7 text-cream-muted">
                                    Propuesta gastronómica acompañada por vinos
                                    seleccionados de la bodega.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Reserva */}
                    <div className="border border-gold/20 bg-surface p-6 md:p-8">
                        <h2 className="text-3xl md:text-4xl">
                            Solicitar reserva
                        </h2>

                        <form
                            className="mt-8 space-y-6"
                            onSubmit={handleSubmit}
                        >
                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="name"
                                >
                                    Nombre y apellido
                                </label>

                                <input
                                    className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none placeholder:text-cream-muted/50 focus:border-gold"
                                    id="name"
                                    name="name"
                                    type="text"
                                    placeholder="Ingresá tu nombre"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div>
                                    <label
                                        className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                        htmlFor="date"
                                    >
                                        Fecha
                                    </label>

                                    <input
                                        className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none focus:border-gold"
                                        id="date"
                                        min={today}
                                        name="date"
                                        type="date"
                                        required
                                    />
                                </div>

                                <div>
                                    <label
                                        className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                        htmlFor="people"
                                    >
                                        Personas
                                    </label>

                                    <input
                                        className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none focus:border-gold"
                                        id="people"
                                        min="1"
                                        name="people"
                                        type="number"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="experience"
                                >
                                    Experiencia
                                </label>

                                <select
                                    className="w-full border border-gold/30 bg-page px-4 py-3 text-cream outline-none focus:border-gold"
                                    defaultValue=""
                                    id="experience"
                                    name="experience"
                                    required
                                >
                                    <option disabled value="">
                                        Seleccioná una opción
                                    </option>

                                    <option value="Visita guiada">
                                        Visita guiada
                                    </option>

                                    <option value="Visita y degustación">
                                        Visita y degustación
                                    </option>

                                    <option value="Visita y cena">
                                        Visita y cena
                                    </option>

                                    <option value="Cena en la bodega">
                                        Cena en la bodega
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm uppercase tracking-wide text-gold"
                                    htmlFor="message"
                                >
                                    Consulta adicional
                                </label>

                                <textarea
                                    className="min-h-32 w-full resize-y border border-gold/30 bg-page px-4 py-3 text-cream outline-none placeholder:text-cream-muted/50 focus:border-gold"
                                    id="message"
                                    name="message"
                                    placeholder="Contanos si tenés alguna consulta o requerimiento"
                                />
                            </div>

                            <button
                                className="inline-flex w-full items-center justify-center border border-gold bg-gold px-6 py-3 text-sm uppercase tracking-wide text-page hover:bg-transparent hover:text-gold"
                                type="submit"
                            >
                                Continuar por WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Reservations