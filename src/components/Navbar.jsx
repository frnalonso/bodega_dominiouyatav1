import { useState } from "react"
import { Link } from "react-router-dom"
import Logo from "./Logo.jsx"

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className="relative z-50 w-full border-b border-gold/20 bg-page text-cream">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">

                {/* Logo */}
                <div className="justify-self-start text-gold">
                    <Link to="/" onClick={closeMenu}>
                        <Logo />
                    </Link>
                </div>

                {/* Menú de escritorio */}
                <ul className="hidden items-center gap-10 lg:flex">
                    <li>
                        <Link
                            className="py-2 uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                            to="/"
                        >
                            Inicio
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="py-2 uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                            to="/historia"
                        >
                            Historia
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="py-2 uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                            to="/vinos"
                        >
                            Nuestros vinos
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="py-2 uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                            to="/visitas"
                        >
                            Visitas
                        </Link>
                    </li>

                    <li>
                        <Link
                            className="py-2 uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                            to="/contacto"
                        >
                            Contacto
                        </Link>
                    </li>
                </ul>

                {/* Reserva en escritorio */}
                <Link
                    className="hidden justify-self-end border border-gold px-6 py-3 uppercase tracking-[0.72px] text-gold hover:bg-gold hover:text-page lg:inline-flex"
                    to="/reservas"
                >
                    Reservar visita
                </Link>

                {/* Botón hamburguesa */}
                <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center text-2xl text-gold lg:hidden"
                    aria-controls="mobile-menu"
                    aria-expanded={isMenuOpen}
                    aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? "✕" : "☰"}
                </button>
            </nav>

            {/* Menú desplegable para celular */}
            {isMenuOpen && (
                <div
                    className="absolute left-0 top-full w-full border-b border-gold/20 bg-page px-4 py-6 shadow-lg lg:hidden"
                    id="mobile-menu"
                >
                    <ul className="flex flex-col gap-5">
                        <li>
                            <Link
                                className="block uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                                to="/"
                                onClick={closeMenu}
                            >
                                Inicio
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="block uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                                to="/historia"
                                onClick={closeMenu}
                            >
                                Historia
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="block uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                                to="/vinos"
                                onClick={closeMenu}
                            >
                                Nuestros vinos
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="block uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                                to="/visitas"
                                onClick={closeMenu}
                            >
                                Visitas
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="block uppercase tracking-[0.72px] text-cream-muted hover:text-gold"
                                to="/contacto"
                                onClick={closeMenu}
                            >
                                Contacto
                            </Link>
                        </li>

                        <li>
                            <Link
                                className="mt-2 inline-flex w-full items-center justify-center border border-gold px-6 py-3 uppercase tracking-[0.72px] text-gold hover:bg-gold hover:text-page"
                                to="/reservas"
                                onClick={closeMenu}
                            >
                                Reservar visita
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    )
}

export default Navbar