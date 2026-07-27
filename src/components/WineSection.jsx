import WineCard from './WineCard.jsx'

import malbecImage from '../assets/wines/vino_card1.png'
import cabernetImage from '../assets/wines/vino_card2.png'
import blendImage from '../assets/wines/vino_card3.png'

const wines = [
    {
        id: 1,
        name: 'Malbec',
        description:
            'Intenso y elegante, con notas a frutos rojos y especias dulces.',
        image: malbecImage,
        href: '/vinos/malbec',
    },
    {
        id: 2,
        name: 'Cabernet Sauvignon',
        description:
            'Estructurado y profundo, con un final persistente y equilibrado.',
        image: cabernetImage,
        href: '/vinos/cabernet-sauvignon',
    },
    {
        id: 3,
        name: 'Blend',
        description:
            'Una combinación equilibrada de cuerpo, suavidad y complejidad.',
        image: blendImage,
        href: '/vinos/blend',
    },
]

const WinesSection = () => {
    return (
        <section className="w-full bg-page py-16 text-cream md:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 md:px-6">

                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm uppercase tracking-[2px] text-gold">
                        Nuestros vinos
                    </p>

                    <h2 className="mt-3 text-4xl font-normal leading-tight text-cream md:text-5xl lg:text-6xl">
                        El carácter de nuestra tierra
                    </h2>

                    <p className="mt-5 text-base leading-7 text-cream-muted md:text-lg">
                        Vinos elaborados con dedicación, identidad y respeto por
                        el origen de cada variedad.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {wines.map((wine) => (
                        <WineCard
                            key={wine.id}
                            image={wine.image}
                            name={wine.name}
                            description={wine.description}
                            href={wine.href}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}

export default WinesSection