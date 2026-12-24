import SEO from "../components/SEO";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectVisual from "../components/projects/ProjectVisual";

function ProjectDetails() {
    const { slug } = useParams();

    const project = projects.find(
        (item) => item.slug === slug
    );

    if (!project) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-background px-5 pt-24">
                <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                        Project Not Found
                    </p>

                    <h1 className="mt-4 text-3xl font-bold text-foreground">
                        This project does not exist.
                    </h1>

                    <Link
                        to="/projects"
                        className="mt-7 inline-flex rounded-lg bg-accent px-6 py-3 font-semibold text-[#090B10] transition hover:bg-accent-hover"
                    >
                        Back to Projects
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-background pb-24 pt-32">
            <SEO
                title={project.title}
                description={
                    project.description ||
                    `Explore the ${project.title} project by Aalok Parekh, including its concept, approach and technologies.`
                }
                path={`/projects/${project.slug}`}
            />
            <div className="container-custom max-w-5xl">

                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-accent"
                >
                    <span aria-hidden="true">←</span>
                    Back to Projects
                </Link>

                <div className="mt-8">
                    <ProjectVisual visual={project.visual} />

                    <div className="mt-10">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="text-sm font-semibold text-accent">
                                {project.category}
                            </span>

                            <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                                {project.status}
                            </span>
                        </div>

                        <h1 className="mt-5 text-4xl font-bold text-foreground sm:text-5xl">
                            {project.title}
                        </h1>

                        <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
                            {project.summary}
                        </p>
                    </div>
                </div>

                {/* Overview */}
                <div className="mt-16 grid gap-10 md:grid-cols-[1.4fr_0.8fr]">
                    <div>
                        <h2 className="text-2xl font-bold text-foreground">
                            Project Overview
                        </h2>

                        <p className="mt-5 leading-8 text-muted">
                            {project.overview}
                        </p>

                        <h2 className="mt-12 text-2xl font-bold text-foreground">
                            Problem
                        </h2>

                        <p className="mt-5 leading-8 text-muted">
                            {project.problem}
                        </p>

                        <h2 className="mt-12 text-2xl font-bold text-foreground">
                            My Approach
                        </h2>

                        <p className="mt-5 leading-8 text-muted">
                            {project.approach}
                        </p>
                    </div>

                    {/* Project Information */}
                    <aside className="h-fit rounded-2xl border border-border bg-card p-6">
                        <h3 className="text-lg font-bold text-foreground">
                            Project Information
                        </h3>

                        <div className="mt-6 border-t border-border pt-5">
                            <p className="text-xs uppercase tracking-wider text-muted">
                                Category
                            </p>
                            <p className="mt-2 text-sm font-medium text-foreground">
                                {project.category}
                            </p>
                        </div>

                        <div className="mt-5 border-t border-border pt-5">
                            <p className="text-xs uppercase tracking-wider text-muted">
                                Status
                            </p>
                            <p className="mt-2 text-sm font-medium text-foreground">
                                {project.status}
                            </p>
                        </div>

                        <div className="mt-5 border-t border-border pt-5">
                            <p className="text-xs uppercase tracking-wider text-muted">
                                Technologies
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                                {project.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="rounded-md border border-border bg-secondary px-3 py-2 text-xs text-text-secondary"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Features */}
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-foreground">
                        Key Features & Scope
                    </h2>

                    <div className="mt-7 grid gap-4 sm:grid-cols-2">
                        {project.features.map((feature, index) => (
                            <div
                                key={feature}
                                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <p className="pt-1 text-sm leading-6 text-text-secondary">
                                    {feature}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center sm:p-12">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                        Explore More
                    </p>

                    <h2 className="mt-4 text-2xl font-bold text-foreground">
                        Interested in my work?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
                        Explore more projects or get in touch to discuss a possible
                        collaboration.
                    </p>

                    <div className="mt-7 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/projects"
                            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                        >
                            All Projects
                        </Link>

                        <Link
                            to="/contact"
                            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-[#090B10] transition hover:bg-accent-hover"
                        >
                            Contact Me
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ProjectDetails;
