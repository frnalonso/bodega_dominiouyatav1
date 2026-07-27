import malbecImage from "../assets/wines/vino_card1.png"
import cabernetImage from "../assets/wines/vino_card2.png"
import blendImage from "../assets/wines/vino_card3.png"

const wines = [
    {
        id: 1,
        name: "Malbec",
        description:
            "Intenso y elegante, con notas a frutos rojos, especias dulces y un final persistente.",
        image: malbecImage,
        href: "/vinos/malbec",
    },
    {
        id: 2,
        name: "Cabernet Sauvignon",
        description:
            "Estructurado y profundo, con aromas a frutos negros y un carácter equilibrado.",
        image: cabernetImage,
        href: "/vinos/cabernet-sauvignon",
    },
    {
        id: 3,
        name: "Blend",
        description:
            "Una combinación armoniosa de variedades, con cuerpo, suavidad y complejidad.",
        image: blendImage,
        href: "/vinos/blend",
    },
]

export default wines