import { Link } from 'react-router'
import Logo from './Logo.jsx'

const Footer = () => {
    return (
        <footer className="w-full border-t border-gold/20 bg-surface text-cream">
            <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:py-16">

                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">

                    {/* Identidad */}
                    <div>
                        <div className="text-gold">
                            <Logo />
                        </div>
                        <p className="mt-5 max-w-xs text-base leading-7 text-cream-muted">
                            Tradición, pasión y dedicación para ofrecer vinos y
                            experiencias únicas en cada visita.
                        </p>

                        <div className="mt-6 flex items-center gap-5">
                            <a className='text-cream-muted transition-colors hover:text-gold' href="#" aria-label="Instagram de Girolo">
                                Instagram
                            </a>

                            <a className='text-cream-muted transition-colors hover:text-gold' href="#" aria-label="Facebook de Girolo">
                                Facebook
                            </a>
                        </div>
                    </div>

                    {/* Navegación */}
                    <div>
                        <h2 className="text-sm font-medium uppercase tracking-[1.5px] text-gold">
                            Enlaces
                        </h2>

                        <ul className="mt-5 flex flex-col gap-3 text-cream-muted">
                            <li>
                                <Link to="/" className="text-cream-muted transition-colors hover:text-gold">
                                    Inicio
                                </Link>
                            </li>

                            <li>
                                <Link to="/historia" className="text-cream-muted transition-colors hover:text-gold">
                                    Historia
                                </Link>
                            </li>

                            <li>
                                <Link to="/vinos" className="text-cream-muted transition-colors hover:text-gold">
                                    Nuestros vinos
                                </Link>
                            </li>

                            <li>
                                <Link to="/visitas" className="text-cream-muted transition-colors hover:text-gold">
                                    Visitas
                                </Link>
                            </li>

                            <li>
                                <Link to="/contacto" className="text-cream-muted transition-colors hover:text-gold">
                                    Contacto
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h2 className="text-sm font-medium uppercase tracking-[1.5px] text-gold">
                            Visítanos
                        </h2>

                        <div className="mt-5 flex flex-col gap-3 leading-7 text-cream-muted">
                            <p>
                                San Martín, Mendoza
                                <br />
                                Argentina
                            </p>

                            <a className="text-cream-muted transition-colors hover:text-gold" href="tel:+5492611234567">
                                +54 9 261 123 4567
                            </a>

                            <a className="text-cream-muted transition-colors hover:text-gold" href="mailto:info@girolo.com">
                                info@girolo.com
                            </a>

                            <Link
                                className="mt-3 inline-flex w-fit items-center justify-center border px-6 py-3 text-sm uppercase tracking-[0.72px] border-gold text-gold transition-colors hover:bg-gold hover:text-page"
                                to="/reservas"
                            >
                                Reservar visita
                            </Link>
                        </div>
                    </div>

                </div>

                {/* Parte inferior */}
                <div className="mt-12 border-t border-gold/20 pt-6 text-center text-sm text-cream-muted">
                    <p>
                        © 2026 Domino de Uyata. Todos los derechos reservados.
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer