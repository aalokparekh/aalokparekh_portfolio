
import {
    FiCode,
    FiTarget,
    FiTrendingUp,
    FiSearch,
    FiArrowUpRight,
} from "react-icons/fi";

import Button from "../Button";

const services = [
    {
        number: "01",
        title: "Website Development",
        description:
            "Responsive and user-friendly website development using modern frontend technologies.",
        icon: FiCode,
    },
    {
        number: "02",
        title: "Meta & Google Ads",
        description:
            "Campaign planning, audience research and advertising strategy.",
        icon: FiTarget,
    },
    {
        number: "03",
        title: "Performance Marketing",
        description:
            "Learning data-driven campaign analysis and optimization.",
        icon: FiTrendingUp,
    },
    {
        number: "04",
        title: "Local SEO",
        description:
            "Local search visibility and Google Business Profile optimization.",
        icon: FiSearch,
    },
];

function HomeServices() {
    return (
        <section className="border-b border-border bg-secondary/30 py-24">
            <div className="container-custom">

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                            02 / Areas of Focus
                        </p>

                        <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
                            What I Work On.
                        </h2>

                        <p className="mt-4 max-w-xl leading-8 text-muted">
                            Exploring practical solutions across web
                            development and digital marketing.
                        </p>
                    </div>

                    <Button to="/services" variant="secondary">
                        View All Services
                        <FiArrowUpRight size={17} />
                    </Button>
                </div>

                <div className="mt-12 grid gap-5 sm:grid-cols-2">
                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <article
                                key={service.number}
                                className="group rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted">
                                        {service.number}
                                    </span>

                                    <Icon
                                        size={23}
                                        className="text-accent transition-transform duration-300 group-hover:scale-110"
                                    />
                                </div>

                                <h3 className="mt-8 text-xl font-semibold text-foreground">
                                    {service.title}
                                </h3>

                                <p className="mt-3 leading-7 text-muted">
                                    {service.description}
                                </p>
                            </article>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default HomeServices;
