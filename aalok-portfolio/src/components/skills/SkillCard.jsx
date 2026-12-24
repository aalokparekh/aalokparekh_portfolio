
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaNodeJs,
    FaDatabase,
    FaSearch,
    FaBullhorn,
    FaGoogle,
    FaMapMarkerAlt,
    FaPenNib,
    FaEnvelope,
    FaPalette,
    FaTable,
    FaChartLine,
} from "react-icons/fa";

import { SiTailwindcss } from "react-icons/si";

const skillIcons = {
    html: FaHtml5,
    css: FaCss3Alt,
    javascript: FaJs,
    react: FaReact,
    tailwind: SiTailwindcss,
    node: FaNodeJs,
    database: FaDatabase,
    search: FaSearch,
    bullhorn: FaBullhorn,
    google: FaGoogle,
    map: FaMapMarkerAlt,
    pen: FaPenNib,
    envelope: FaEnvelope,
    palette: FaPalette,
    table: FaTable,
    chart: FaChartLine,
};

function SkillCard({ skill }) {
    const Icon = skillIcons[skill.icon] || FaChartLine;

    return (
        <article className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-soft-blue">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-accent transition-colors duration-300 group-hover:border-accent/40">
                <Icon size={23} aria-hidden="true" />
            </div>

            <div className="min-w-0">
                <h3 className="text-sm font-semibold text-foreground sm:text-base">
                    {skill.name}
                </h3>

                <p className="mt-1 text-xs text-muted">
                    {skill.type}
                </p>
            </div>

        </article>
    );
}

export default SkillCard;
