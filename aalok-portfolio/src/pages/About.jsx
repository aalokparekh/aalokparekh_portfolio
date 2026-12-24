import SEO from "../components/SEO";
import { motion, useReducedMotion } from "framer-motion";
import { FaGraduationCap, FaCode, FaBullhorn, FaLightbulb, FaShieldAlt, FaRocket } from "react-icons/fa";
import PageIntro from "../components/PageIntro";
import Button from "../components/Button";

const aboutCards = [
    {
        icon: FaCode,
        title: "Web Development",
        description:
            "I am learning to build responsive and user-friendly websites using modern frontend technologies and clean code.",
    },
    {
        icon: FaBullhorn,
        title: "Digital Marketing",
        description:
            "I explore SEO, Meta Ads, Google Ads and digital marketing strategies to understand how businesses grow online.",
    },
    {
        icon: FaShieldAlt,
        title: "Technology & Security",
        description:
            "I am interested in cyber security, technology innovation and understanding how digital systems work.",
    },
    {
        icon: FaLightbulb,
        title: "AI & Innovation",
        description:
            "I explore AI-powered tools and modern workflows to improve productivity, creativity and problem-solving.",
    },
];

const journey = [
    {
        number: "01",
        title: "Building My Foundation",
        description:
            "Developing my understanding of programming, web technologies and computer science fundamentals.",
    },
    {
        number: "02",
        title: "Exploring Digital Marketing",
        description:
            "Learning SEO, social media marketing, Meta Ads and Google Ads through practice and learning assignments.",
    },
    {
        number: "03",
        title: "Learning Through Projects",
        description:
            "Applying my knowledge through personal website projects, product concepts and digital marketing practice.",
    },
];

const interests = [
    "Artificial Intelligence",
    "Cyber Security",
    "Web Development",
    "Performance Marketing",
    "Search Engine Optimization",
    "Business Growth",
    "Technology Innovation",
    "Social Media Strategy",
];

function About() {
    const shouldReduceMotion = useReducedMotion();

    const animation = {
        initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: shouldReduceMotion ? 0 : 0.5 },
    };

    return (
        <main className="container-custom min-h-screen py-28">
            <SEO
                title="About Me"
                description="Learn about Aalok Parekh's education, journey, interests and developing skills in web development, digital marketing, AI and cyber security."
                path="/about"
            />
            {/* Page Introduction */}
            <PageIntro
                eyebrow="ABOUT ME"
                title="Curiosity Drives My Journey."
                description="I am an aspiring web developer and digital marketer with an interest in AI, cyber security, modern technology and digital growth."
            />

            {/* Introduction */}
            <motion.section
                {...animation}
                className="grid gap-8 md:grid-cols-[1.3fr_0.7fr]"
            >
                <div className="rounded-xl border border-border bg-card p-7 md:p-9">
                    <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                        Who I Am
                    </span>

                    <h2 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">
                        A learner focused on technology and digital growth.
                    </h2>

                    <p className="mt-5 leading-8 text-muted">
                        I am an aspiring AI web developer and digital marketer who
                        enjoys exploring how technology can solve practical problems
                        and create meaningful digital experiences.
                    </p>

                    <p className="mt-4 leading-8 text-muted">
                        My learning journey combines web development, digital
                        marketing and emerging technologies. I focus on strengthening
                        my fundamentals, practising new skills and building personal
                        projects to turn ideas into practical solutions.
                    </p>

                    <p className="mt-4 leading-8 text-muted">
                        As an entry-level professional, I believe in continuous
                        learning, honest work and improving through real practice.
                    </p>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-7 md:p-9">
                    <div>
                        <FaGraduationCap className="text-3xl text-accent" />

                        <span className="mt-6 block text-sm font-semibold uppercase tracking-widest text-muted">
                            Education
                        </span>

                        <h3 className="mt-3 text-xl font-bold text-foreground">
                            BSCCS (Cyber Security)
                        </h3>

                        <p className="mt-3 leading-7 text-muted">
                            Dr. Babasaheb Ambedkar Open University (BAOU)
                        </p>
                    </div>

                    <div className="mt-8 border-t border-border pt-6">
                        <p className="text-sm text-muted">Professional Status</p>
                        <p className="mt-2 font-semibold text-accent">
                            Fresher / Entry-Level Professional
                        </p>
                    </div>
                </div>
            </motion.section>

            {/* What I Explore */}
            <section className="mt-24">
                <div className="mb-10 max-w-2xl">
                    <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                        WHAT I EXPLORE
                    </span>

                    <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                        Different interests. One direction.
                    </h2>

                    <p className="mt-4 leading-8 text-muted">
                        I am building knowledge across different areas of technology
                        and digital business.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    {aboutCards.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.title}
                                {...animation}
                                transition={{
                                    duration: shouldReduceMotion ? 0 : 0.5,
                                    delay: shouldReduceMotion ? 0 : index * 0.08,
                                }}
                                className="group rounded-xl border border-border bg-card p-7 transition-colors duration-300 hover:border-accent/50"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background">
                                    <Icon className="text-xl text-accent" />
                                </div>

                                <h3 className="mt-6 text-xl font-semibold text-foreground">
                                    {item.title}
                                </h3>

                                <p className="mt-3 leading-7 text-muted">
                                    {item.description}
                                </p>
                            </motion.article>
                        );
                    })}
                </div>
            </section>

            {/* My Journey */}
            <section className="mt-24">
                <div className="mb-10 max-w-2xl">
                    <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                        MY JOURNEY
                    </span>

                    <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                        Learning, practising and improving.
                    </h2>

                    <p className="mt-4 leading-8 text-muted">
                        My journey is focused on building strong fundamentals and
                        gaining practical knowledge step by step.
                    </p>
                </div>

                <div className="space-y-5">
                    {journey.map((item, index) => (
                        <motion.div
                            key={item.number}
                            {...animation}
                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.5,
                                delay: shouldReduceMotion ? 0 : index * 0.08,
                            }}
                            className="grid gap-4 rounded-xl border border-border bg-card p-6 md:grid-cols-[70px_1fr] md:items-start md:p-8"
                        >
                            <span className="text-2xl font-bold text-accent">
                                {item.number}
                            </span>

                            <div>
                                <h3 className="text-xl font-semibold text-foreground">
                                    {item.title}
                                </h3>

                                <p className="mt-3 leading-7 text-muted">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Interests */}
            <section className="mt-24">
                <div className="mb-8">
                    <span className="text-sm font-semibold uppercase tracking-widest text-accent">
                        MY INTERESTS
                    </span>

                    <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                        Topics that keep me curious.
                    </h2>
                </div>

                <div className="flex flex-wrap gap-3">
                    {interests.map((interest) => (
                        <span
                            key={interest}
                            className="rounded-full border border-border bg-card px-5 py-3 text-sm text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                        >
                            {interest}
                        </span>
                    ))}
                </div>
            </section>

            {/* My Approach */}
            <motion.section
                {...animation}
                className="mt-24 rounded-xl border border-border bg-card p-8 md:p-12"
            >
                <FaRocket className="text-3xl text-accent" />

                <span className="mt-6 block text-sm font-semibold uppercase tracking-widest text-accent">
                    MY APPROACH
                </span>

                <h2 className="mt-4 max-w-2xl text-3xl font-bold text-foreground md:text-4xl">
                    Stay curious. Build consistently. Keep improving.
                </h2>

                <p className="mt-5 max-w-2xl leading-8 text-muted">
                    I believe good work starts with understanding the problem.
                    My approach is to learn the fundamentals, plan carefully,
                    build with purpose and improve through feedback and practice.
                </p>

                <div className="mt-8">
                    <Button to="/projects" variant="secondary">
                        Explore My Projects
                    </Button>
                </div>
            </motion.section>

            {/* Contact CTA */}
            <section className="mt-20 text-center">
                <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                    Have an idea or opportunity?
                </h2>

                <p className="mx-auto mt-4 max-w-xl leading-8 text-muted">
                    I am open to connecting, learning and exploring meaningful
                    opportunities in web development and digital marketing.
                </p>

                <div className="mt-8">
                    <Button to="/contact">Let's Connect</Button>
                </div>
            </section>
        </main>
    );
}

export default About;
