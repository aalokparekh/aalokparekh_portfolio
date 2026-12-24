
import { Helmet } from "react-helmet-async";
import { seoConfig } from "../data/seo";

function SEO({
    title,
    description,
    path = "/",
    image,
    imageAlt,
    type = "website",
    noIndex = false,
    jsonLd,
}) {
    const pageTitle = title
        ? `${title} | ${seoConfig.siteName}`
        : seoConfig.defaultTitle;

    const pageDescription =
        description || seoConfig.defaultDescription;

    const canonicalUrl = new URL(
        path,
        seoConfig.siteUrl
    ).toString();

    const imageUrl = new URL(
        image || seoConfig.defaultImage,
        seoConfig.siteUrl
    ).toString();

    const finalImageAlt =
        imageAlt ||
        `${seoConfig.siteName} — Portfolio Preview`;

    const structuredData = jsonLd
        ? JSON.stringify(jsonLd).replace(/</g, "\\u003c")
        : null;

    return (
        <Helmet>
            {/* Basic SEO */}
            <title>{pageTitle}</title>

            <meta
                name="description"
                content={pageDescription}
            />

            <meta
                name="author"
                content={seoConfig.author}
            />

            <meta
                name="robots"
                content={
                    noIndex
                        ? "noindex, nofollow"
                        : "index, follow, max-image-preview:large"
                }
            />

            <meta
                name="googlebot"
                content={
                    noIndex
                        ? "noindex, nofollow"
                        : "index, follow, max-image-preview:large"
                }
            />

            <link
                rel="canonical"
                href={canonicalUrl}
            />

            {/* Open Graph */}
            <meta
                property="og:type"
                content={type}
            />

            <meta
                property="og:site_name"
                content={seoConfig.siteName}
            />

            <meta
                property="og:title"
                content={pageTitle}
            />

            <meta
                property="og:description"
                content={pageDescription}
            />

            <meta
                property="og:url"
                content={canonicalUrl}
            />

            <meta
                property="og:locale"
                content="en_IN"
            />

            {/* Open Graph Image */}
            <meta
                property="og:image"
                content={imageUrl}
            />

            <meta
                property="og:image:secure_url"
                content={imageUrl}
            />

            <meta
                property="og:image:type"
                content="image/png"
            />

            <meta
                property="og:image:width"
                content="1200"
            />

            <meta
                property="og:image:height"
                content="630"
            />

            <meta
                property="og:image:alt"
                content={finalImageAlt}
            />

            {/* Twitter / X Cards */}
            <meta
                name="twitter:card"
                content="summary_large_image"
            />

            <meta
                name="twitter:title"
                content={pageTitle}
            />

            <meta
                name="twitter:description"
                content={pageDescription}
            />

            <meta
                name="twitter:image"
                content={imageUrl}
            />

            <meta
                name="twitter:image:alt"
                content={finalImageAlt}
            />

            {seoConfig.twitterHandle && (
                <meta
                    name="twitter:site"
                    content={seoConfig.twitterHandle}
                />
            )}

            {/* Structured Data */}
            {structuredData && (
                <script type="application/ld+json">
                    {structuredData}
                </script>
            )}
        </Helmet>
    );
}

export default SEO;
