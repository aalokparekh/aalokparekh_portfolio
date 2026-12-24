
import { skillCategories } from "../../data/skills";
import SkillCategory from "./SkillCategory";

function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-border py-24"
    >
      <div className="container-custom">

        {/* Section Heading */}
        <div className="mb-16 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            03 / Skills & Technologies
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
            Skills I Am
            <span className="block text-muted">
              Building With.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-muted">
            A growing collection of technologies, marketing
            concepts and tools I am learning and using in
            practical work.
          </p>
        </div>

        {/* Skill Categories */}
        <div>
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>

        {/* Honest Skill Note */}
        <div className="mt-16 rounded-xl border border-border bg-secondary/40 p-6 sm:p-8">
          <p className="text-sm font-semibold text-accent">
            Continuous Learning
          </p>

          <p className="mt-3 max-w-3xl leading-8 text-muted">
            I am continuously improving these skills through
            coursework, hands-on practice and personal
            projects. My focus is on building strong
            fundamentals and applying what I learn.
          </p>
        </div>

      </div>
    </section>
  );
}

export default SkillsSection;
