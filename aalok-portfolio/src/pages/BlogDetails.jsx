
import { Link, useParams } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";
import SEO from "../components/SEO";

function BlogDetails() {
    const { slug } = useParams();

    const post = blogPosts.find(
        (item) => item.slug === slug
    );

    if (!post) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-background px-5 pt-24">
                <div className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                        Article Not Found
                    </p>

                    <h1 className="mt-4 text-3xl font-bold text-foreground">
                        This article does not exist.
                    </h1>

                    <Link
                        to="/blog"
                        className="mt-7 inline-flex rounded-lg bg-accent px-6 py-3 font-semibold text-[#090B10] transition hover:bg-accent-hover"
                    >
                        Back to Blog
                    </Link>
                </div>
            </section>
        );
    }

    const formattedDate = new Date(
        `${post.date}T00:00:00`
    ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <article className="min-h-screen bg-background pb-24 pt-32">
            <SEO
                title={post.title}
                description={
                    post.excerpt ||
                    post.description ||
                    `Read ${post.title} by Aalok Parekh.`
                }
                path={`/blog/${post.slug}`}
                type="article"
                noIndex={post.status === "Draft"}
            />
            <div className="container-custom max-w-4xl">

                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-accent"
                >
                    <span aria-hidden="true">←</span>
                    Back to Blog
                </Link>

                {/* Article Header */}
                <header className="mt-10 border-b border-border pb-10">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm font-semibold text-accent">
                            {post.category}
                        </span>

                        <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                            {post.status}
                        </span>
                    </div>

                    <h1 className="mt-6 text-3xl font-bold leading-tight text-foreground sm:text-5xl">
                        {post.title}
                    </h1>

                    <p className="mt-6 text-base leading-8 text-muted">
                        {post.excerpt}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-muted">
                        <span>{formattedDate}</span>
                        <span aria-hidden="true">•</span>
                        <span>{post.readTime}</span>
                    </div>
                </header>

                {/* Article Content */}
                <div className="mx-auto mt-12 max-w-3xl">
                    <p className="text-lg leading-9 text-text-secondary">
                        {post.introduction}
                    </p>

                    {post.sections.map((section, index) => (
                        <section
                            key={section.heading}
                            className="mt-12"
                        >
                            <div className="mb-4 flex items-center gap-3">
                                <span className="text-sm font-semibold text-accent">
                                    0{index + 1}
                                </span>

                                <div className="h-px flex-1 bg-border" />
                            </div>

                            <h2 className="text-2xl font-bold text-foreground">
                                {section.heading}
                            </h2>

                            <p className="mt-5 text-base leading-8 text-muted">
                                {section.content}
                            </p>
                        </section>
                    ))}

                    {/* Conclusion */}
                    <section className="mt-14 rounded-2xl border border-border bg-card p-7 sm:p-9">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                            Final Thoughts
                        </p>

                        <p className="mt-4 text-base leading-8 text-text-secondary">
                            {post.conclusion}
                        </p>
                    </section>

                    {/* Tags */}
                    <div className="mt-10">
                        <h3 className="text-sm font-semibold text-foreground">
                            Topics
                        </h3>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-md border border-border bg-card px-3 py-2 text-xs text-muted"
                                >
                                    #{tag.replace(/\s+/g, "")}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center sm:p-12">
                    <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                        Keep Exploring
                    </p>

                    <h2 className="mt-4 text-2xl font-bold text-foreground">
                        More ideas. More learning.
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted">
                        Explore other articles or get in touch to discuss technology,
                        marketing and new ideas.
                    </p>

                    <div className="mt-7 flex flex-wrap justify-center gap-4">
                        <Link
                            to="/blog"
                            className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
                        >
                            All Articles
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
        </article>
    );
}

export default BlogDetails;
