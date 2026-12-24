
import { motion, useReducedMotion } from "framer-motion";
import SkillCard from "./SkillCard";

function SkillCategory({ category, index = 0 }) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={
                shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.1,
            }}
            className="mb-14 last:mb-0"
        >
            <div className="mb-7">
                <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-accent">
                        0{index + 1}
                    </span>

                    <div className="h-px flex-1 bg-border" />
                </div>

                <h3 className="mt-5 text-2xl font-bold text-foreground">
                    {category.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                    {category.description}
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => (
                    <SkillCard
                        key={skill.name}
                        skill={skill}
                    />
                ))}
            </div>
        </motion.div>
    );
}

export default SkillCategory;
