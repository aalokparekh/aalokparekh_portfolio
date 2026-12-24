
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

function BlogCard({ post, index = 0 }) {
    const shouldReduceMotion = useReducedMotion();


    return (
        <motion.article
            initial={
                shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.07,
            }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-accent/50"
        >
            <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-border bg-[#111A26]">
                <div className="absolute h-36 w-36 rounded-full bg-accent/10 blur-3xl transition-transform duration-500 group-hover:scale-150" />

                <div className="relative text-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                        {post.category}
                    </span>

                    <div className="mx-auto mt-4 h-px w-16 bg-accent/60" />

                    <p className="mt-4 text-sm text-muted">
                        Aalok's Journal
                    </p>
                </div>

                <span className="absolute right-4 top-4 rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-muted">
                    {post.status}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span>{post.readTime}</span>
                </div>

                <h2 className="mt-4 text-xl font-bold leading-8 text-foreground transition-colors group-hover:text-accent">
                    {post.title}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                    {post.excerpt}
                </p>

                <Link
                    to={`/blog/${post.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3"
                >
                    Read Article
                    <span aria-hidden="true">↗</span>
                </Link>
            </div>
        </motion.article>
    );
}

export default BlogCard;
