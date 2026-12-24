import SEO from "../components/SEO";
import { motion, useReducedMotion } from "framer-motion";
import BlogGrid from "../components/blog/BlogGrid";

function Blog() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="min-h-screen bg-background pb-24 pt-32">
            <SEO
                title="Blog"
                description="Read articles and learning notes about web development, artificial intelligence, SEO, technology and digital growth."
                path="/blog"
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
                        Insights & Ideas
                    </p>

                    <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                        The <span className="text-accent">Blog.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
                        Thoughts, learning notes and ideas about AI, technology,
                        web development, digital marketing, business and psychology.
                    </p>
                </motion.div>

                <BlogGrid />
            </div>
        </section>
    );
}

export default Blog;
