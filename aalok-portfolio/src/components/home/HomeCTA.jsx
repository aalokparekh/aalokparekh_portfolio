
import { FiArrowUpRight } from "react-icons/fi";
import Button from "../Button";

function HomeCTA() {
    return (
        <section className="py-24">
            <div className="container-custom">
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-7 py-14 sm:px-12 sm:py-16">

                    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-[90px]" />

                    <div className="relative z-10 max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                            Let's Connect
                        </p>

                        <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                            Have an idea?
                            <span className="block text-muted">
                                Let's discuss it.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl leading-8 text-muted">
                            Whether it is a website, a digital marketing
                            idea or a collaboration opportunity, I would
                            be glad to connect.
                        </p>

                        <div className="mt-8">
                            <Button to="/contact">
                                Get In Touch
                                <FiArrowUpRight size={18} />
                            </Button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default HomeCTA;
