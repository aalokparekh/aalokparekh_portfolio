
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import ProjectVisual from "./ProjectVisual";

function ProjectCard({ project, index = 0 }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.article
            initial={
                shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
            }}
            className="group overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/50"
        >
            {/* Project Image */}
            {project.image ? (
                <div className="h-56 overflow-hidden bg-secondary">
                    <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.parentElement.style.display = "none";
                        }}
                    />
                </div>
            ) : (
                <ProjectVisual visual={project.visual} />
            )}

            <div className="p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {project.category}
                    </span>

                    <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                        {project.status}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-muted">
                    {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((technology) => (
                        <span
                            key={technology}
                            className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-text-secondary"
                        >
                            {technology}
                        </span>
                    ))}

                    {project.technologies.length > 3 && (
                        <span className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs text-muted">
                            +{project.technologies.length - 3}
                        </span>
                    )}
                </div>

                <Link
                    to={`/projects/${project.slug}`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3"
                >
                    View Project Details
                    <span aria-hidden="true">↗</span>
                </Link>
            </div>
        </motion.article>
    );
}

export default ProjectCard;
