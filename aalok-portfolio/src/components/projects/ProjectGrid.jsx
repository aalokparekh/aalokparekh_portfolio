
// import { useState } from "react";
// import { projects, projectCategories } from "../../data/projects";
// import ProjectCard from "./ProjectCard";

// function ProjectGrid() {
//     const [activeCategory, setActiveCategory] = useState("All");

//     const filteredProjects =
//         activeCategory === "All"
//             ? projects
//             : projects.filter(
//                 (project) => project.category === activeCategory
//             );

//     return (
//         <div>
//             {/* Category Filters */}
//             <div className="mb-10 flex flex-wrap gap-3">
//                 {projectCategories.map((category) => {
//                     const isActive = activeCategory === category;

//                     return (
//                         <button
//                             key={category}
//                             type="button"
//                             onClick={() => setActiveCategory(category)}
//                             aria-pressed={isActive}
//                             className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${isActive
//                                 ? "border-accent bg-accent text-[#090B10]"
//                                 : "border-border bg-card text-muted hover:border-accent hover:text-accent"
//                                 }`}
//                         >
//                             {category}
//                         </button>
//                     );
//                 })}
//             </div>

//             {/* Project Cards */}
//             {filteredProjects.length > 0 ? (
//                 <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
//                     {filteredProjects.map((project, index) => (
//                         <ProjectCard
//                             key={project.id}
//                             project={project}
//                             index={index}
//                         />
//                     ))}
//                 </div>
//             ) : (
//                 <div className="rounded-2xl border border-border bg-card p-10 text-center">
//                     <p className="text-lg font-semibold text-foreground">
//                         No projects found
//                     </p>

//                     <p className="mt-2 text-sm text-muted">
//                         Please select another category.
//                     </p>
//                 </div>
//             )}

//             <p className="mt-8 text-center text-xs leading-6 text-muted">
//                 Some entries represent concepts or practice work rather than completed
//                 client projects.
//             </p>
//         </div>
//     );
// }

// export default ProjectGrid;

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { projects, projectCategories } from "../../data/projects";
import ProjectCard from "./ProjectCard";

function ProjectGrid() {
    const [activeCategory, setActiveCategory] = useState("All");
    const shouldReduceMotion = useReducedMotion();

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory
            );

    return (
        <section className="w-full">

            {/* Category Filters */}
            <div className="mb-10 flex flex-wrap gap-3">
                {projectCategories.map((category) => {
                    const isActive = activeCategory === category;

                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={isActive}
                            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${isActive
                                    ? "border-accent bg-accent text-[#090B10]"
                                    : "border-border bg-card text-muted hover:border-accent hover:text-accent"
                                }`}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Project Count */}
            <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted">
                    Showing{" "}
                    <span className="font-semibold text-foreground">
                        {filteredProjects.length}
                    </span>{" "}
                    {filteredProjects.length === 1 ? "Project" : "Projects"}
                </p>

                <span className="text-xs uppercase tracking-wider text-muted">
                    {activeCategory}
                </span>
            </div>

            {/* Project Cards */}
            {filteredProjects.length > 0 ? (
                <motion.div
                    layout
                    className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3"
                >
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 20 }
                            }
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.35,
                                delay: shouldReduceMotion
                                    ? 0
                                    : index * 0.06,
                            }}
                        >
                            <ProjectCard
                                project={project}
                                index={index}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="rounded-2xl border border-border bg-card p-10 text-center">
                    <p className="text-lg font-semibold text-foreground">
                        No projects found
                    </p>

                    <p className="mt-2 text-sm text-muted">
                        Please select another category.
                    </p>
                </div>
            )}

            {/* Disclaimer */}
            <p className="mt-8 text-center text-xs leading-6 text-muted">
                Some entries represent concepts or practice work rather than
                completed client projects.
            </p>
        </section>
    );
}

export default ProjectGrid;
