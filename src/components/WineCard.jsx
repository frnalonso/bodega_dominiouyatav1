const WineCard = ({ image, name, description, href }) => {
    return (
        <article  className="mx-auto flex w-full max-w-xs flex-col border border-gold/30 bg-surface p-4 transition-transform duration-300 hover:-translate-y-1">
            
            <div className="flex h-60 items-center justify-center overflow-hidden">
                <img
                    className="h-full w-full object-contain"
                    src={image}
                    alt={`Botella de vino ${name}`}
                />
            </div>

            <div className="flex flex-1 flex-col pt-6">
                <h3 className="text-2xl font-normal text-cream md:text-3xl">
                    {name}
                </h3>

                <p className="mt-4 flex-1 text-base leading-7 text-cream-muted">
                    {description}
                </p>
            </div>

        </article>
    )
}

export default WineCard