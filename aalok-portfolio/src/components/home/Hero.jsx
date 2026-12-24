
import { motion, useReducedMotion } from "framer-motion";
import { ReactTyped } from "react-typed";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

import Button from "../Button";
import HeroVisual from "./HeroVisual";

function Hero() {
    const shouldReduceMotion = useReducedMotion();

    const reveal = {
        hidden: {
            opacity: 0,
            y: shouldReduceMotion ? 0 : 25,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0 : 0.7,
                ease: "easeOut",
            },
        },
    };

    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden border-b border-border"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-accent/5 blur-[100px]" />

            <div className="container-custom grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">

                {/* Hero Content */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: shouldReduceMotion ? 0 : 0.12,
                            },
                        },
                    }}
                    className="relative z-10"
                >
                    <motion.div variants={reveal}>
                        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium tracking-wide text-muted">
                            <span className="h-2 w-2 rounded-full bg-accent" />
                            ASPIRING DEVELOPER · CREATIVE THINKER.
                        </span>
                    </motion.div>

                    <motion.p
                        variants={reveal}
                        className="mt-8 text-sm font-semibold uppercase tracking-[0.3em] text-accent"
                    >
                        Hello, I am
                    </motion.p>

                    <motion.h1
                        variants={reveal}
                        className="mt-4 text-5xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-6xl xl:text-7xl"
                    >
                        Aalok
                        <span className="block text-accent">
                            Parekh.
                        </span>
                    </motion.h1>

                    <motion.div
                        variants={reveal}
                        className="mt-7 min-h-[58px] text-xl font-semibold leading-relaxed text-foreground sm:text-2xl"
                    >
                        <span className="text-muted">I </span>

                        <span className="text-accent">
                            <ReactTyped
                                strings={[
                                    "Build Intelligent Web Experiences.",
                                    "Drive Digital Marketing Growth.",
                                    "Turn Ideas Into Digital Solutions.",
                                    "Explore AI-Powered Innovations.",
                                    "Create Digital Impact."
                                ]}
                                typeSpeed={45}
                                backSpeed={25}
                                backDelay={1400}
                                loop
                                showCursor
                                cursorChar="|"
                            />
                        </span>
                    </motion.div>

                    <motion.p
                        variants={reveal}
                        className="mt-5 max-w-xl text-base leading-8 text-muted"
                    >
                        Combining creativity, technology, and innovation to build meaningful digital experiences through web development, AI, and digital marketing.
                    </motion.p>

                    <motion.div
                        variants={reveal}
                        className="mt-9 flex flex-wrap gap-4"
                    >
                        <Button to="/projects" className="group">
                            Explore My Work
                            <FiArrowUpRight
                                size={18}
                                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                            />
                        </Button>

                        <Button to="/contact" variant="secondary">
                            Contact Me
                        </Button>
                    </motion.div>

                    <motion.div
                        variants={reveal}
                        className="mt-12 flex flex-wrap items-center gap-3 text-xs text-muted"
                    >
                        <span>INTERESTED IN</span>
                        <span className="text-border">/</span>
                        <span>TECHNOLOGY</span>
                        <span className="text-border">/</span>
                        <span>AI</span>
                        <span className="text-border">/</span>
                        <span>DIGITAL GROWTH</span>
                    </motion.div>
                </motion.div>

                {/* Abstract Technology Visual */}
                <motion.div
                    initial={
                        shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.94 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="relative mx-auto w-full max-w-[520px]"
                >
                    <HeroVisual />
                </motion.div>

            </div>

            {/* Scroll Indicator */}
            <a
                href="#home-introduction"
                className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-muted transition-colors hover:text-accent md:flex"
            >
                Scroll to explore
                <FiArrowDown size={15} />
            </a>
        </section>
    );
}

export default Hero;
