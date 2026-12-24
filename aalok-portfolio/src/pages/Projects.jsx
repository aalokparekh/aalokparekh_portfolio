import SEO from "../components/SEO";
import { motion, useReducedMotion } from "framer-motion";
import ProjectGrid from "../components/projects/ProjectGrid";

function Projects() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="min-h-screen bg-background pb-24 pt-32">
            <SEO
                title="Projects"
                description="Explore website development projects, digital product concepts and digital marketing practice by Aalok Parekh."
                path="/projects"
            />
            <div className="container-custom">
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: shouldReduceMotion ? 0 : 0.5,
                    }}
                    className="mb-14 max-w-3xl"
                >
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        My Work
                    </p>

                    <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                        Projects & <span className="text-accent">Experiments.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
                        A collection of my development projects, product concepts and
                        digital marketing practice work. Each project represents an
                        opportunity to learn, experiment and improve.
                    </p>
                </motion.div>

                <ProjectGrid />
            </div>
        </section>
    );
}

export default Projects;
