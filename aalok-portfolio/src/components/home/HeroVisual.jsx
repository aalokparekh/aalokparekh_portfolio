
import { motion } from "framer-motion";
import {
    FiCode,
    FiShield,
    FiCpu,
    FiTrendingUp,
} from "react-icons/fi";

const floatingItems = [
    {
        icon: FiCode,
        label: "Web Development",
        className: "left-0 top-8",
    },
    {
        icon: FiShield,
        label: "Cyber Security",
        className: "right-0 top-24",
    },
    {
        icon: FiCpu,
        label: "Artificial Intelligence",
        className: "bottom-24 left-0",
    },
    {
        icon: FiTrendingUp,
        label: "Digital Growth",
        className: "bottom-8 right-0",
    },
];

function HeroVisual() {
    return (
        <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">

            {/* Background Grid */}
            <div
                className="absolute inset-8 rounded-full opacity-30"
                style={{
                    backgroundImage:
                        "linear-gradient(rgba(112,199,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(112,199,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                    maskImage:
                        "radial-gradient(circle, black 20%, transparent 75%)",
                }}
            />

            {/* Outer Ring */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute h-[82%] w-[82%] rounded-full border border-dashed border-accent/20"
            />

            {/* Inner Ring */}
            <motion.div
                animate={{ rotate: -360 }}
                transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute h-[60%] w-[60%] rounded-full border border-accent/20"
            />

            {/* Central Visual */}
            <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="relative z-10 flex h-44 w-44 items-center justify-center rounded-[32px] border border-accent/30 bg-card shadow-soft-blue sm:h-56 sm:w-56"
            >
                <div className="absolute inset-3 rounded-[25px] border border-border" />

                <svg
                    viewBox="0 0 160 160"
                    className="h-32 w-32 sm:h-40 sm:w-40"
                    fill="none"
                    aria-label="Abstract connected technology nodes"
                    role="img"
                >
                    <circle
                        cx="80"
                        cy="80"
                        r="55"
                        stroke="#70C7FF"
                        strokeOpacity="0.25"
                    />

                    <circle
                        cx="80"
                        cy="80"
                        r="35"
                        stroke="#70C7FF"
                        strokeOpacity="0.45"
                    />

                    <path
                        d="M80 25V135M25 80H135M41 41L119 119M119 41L41 119"
                        stroke="#70C7FF"
                        strokeOpacity="0.45"
                        strokeWidth="1.5"
                    />

                    <circle cx="80" cy="80" r="15" fill="#70C7FF" />

                    <circle cx="80" cy="25" r="5" fill="#70C7FF" />
                    <circle cx="135" cy="80" r="5" fill="#70C7FF" />
                    <circle cx="80" cy="135" r="5" fill="#70C7FF" />
                    <circle cx="25" cy="80" r="5" fill="#70C7FF" />
                </svg>

                <span className="absolute bottom-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted">
                    Digital Systems
                </span>
            </motion.div>

            {/* Floating Labels */}
            {floatingItems.map((item, index) => {
                const Icon = item.icon;

                return (
                    <motion.div
                        key={item.label}
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 4 + index,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.3,
                        }}
                        className={`absolute z-20 flex items-center gap-2 rounded-lg border border-border bg-card/95 px-3 py-3 shadow-soft-blue ${item.className}`}
                    >
                        <Icon className="shrink-0 text-accent" size={16} />

                        <span className="text-[10px] font-medium text-foreground sm:text-xs">
                            {item.label}
                        </span>
                    </motion.div>
                );
            })}

        </div>
    );
}

export default HeroVisual;
