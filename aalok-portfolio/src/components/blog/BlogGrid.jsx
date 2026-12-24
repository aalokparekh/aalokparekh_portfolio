
import { useState } from "react";
import { blogPosts, blogCategories } from "../../data/blogPosts";
import BlogCard from "./BlogCard";

function BlogGrid() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredPosts =
        activeCategory === "All"
            ? blogPosts
            : blogPosts.filter(
                (post) => post.category === activeCategory
            );

    return (
        <div>
            <div className="mb-10 flex flex-wrap gap-3">
                {blogCategories.map((category) => {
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

            {filteredPosts.length > 0 ? (
                <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                    {filteredPosts.map((post, index) => (
                        <BlogCard
                            key={post.id}
                            post={post}
                            index={index}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-border bg-card p-10 text-center">
                    <h3 className="text-lg font-semibold text-foreground">
                        No articles found
                    </h3>

                    <p className="mt-2 text-sm text-muted">
                        Try selecting another category.
                    </p>
                </div>
            )}

            <p className="mt-8 text-center text-xs leading-6 text-muted">
                These are sample article drafts and are not presented as published posts.
            </p>
        </div>
    );
}

export default BlogGrid;
