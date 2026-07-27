import heroImage from '../assets/hero.png'

const Hero = () => {
    return (
        <section className="relative h-110 w-full overflow-hidden md:h-125 lg:h-140">
            
            <img
                className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
                src={heroImage}
                alt="Bodega Girolo al atardecer"
            />
            <div className="absolute inset-0 bg-page/55"></div>
            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 md:px-6">
                <div className="max-w-2xl">
                    <h1 className="text-5xl font-normal leading-none text-cream md:text-7xl lg:text-8xl">
                        Girolo
                    </h1>

                    <p className="mt-4 text-xl text-cream-muted md:text-2xl lg:text-3xl">
                        No somos solo una bodega
                    </p>

                    <a
                        className="mt-8 inline-flex items-center justify-center border border-gold bg-gold px-5 py-3 text-sm uppercase tracking-[0.72px] text-page transition-colors hover:bg-transparent hover:text-gold md:px-6"
                        href="/historia"
                    >
                        Nuestra historia
                    </a>
                </div>
            </div>

        </section>
    )
}

export default Hero