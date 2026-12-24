
function PageIntro({ eyebrow, title, description }) {
    return (
        <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                {eyebrow}
            </p>

            <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                {title}
            </h1>

            {description && (
                <p className="mt-5 text-base leading-8 text-muted sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}

export default PageIntro;
