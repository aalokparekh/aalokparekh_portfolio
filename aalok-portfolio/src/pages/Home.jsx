import SEO from "../components/SEO";
import { seoConfig } from "../data/seo";
import Hero from "../components/home/Hero";
import HomeAbout from "../components/home/HomeAbout";
import HomeServices from "../components/home/HomeServices";
import HomeCTA from "../components/home/HomeCTA";
import SkillsSection from "../components/skills/SkillsSection";

function Home() {
    return (

        <>
            <SEO
                title="AI Web Developer & Digital Marketer"
                description="I am Aalok Parekh, an aspiring AI web developer and digital marketer exploring web development, SEO, performance marketing and modern technology."
                path="/"
                jsonLd={{
                    "@context": "https://schema.org",
                    "@graph": [
                        {
                            "@type": "Person",
                            name: "Aalok Parekh",
                            url: seoConfig.siteUrl,
                            jobTitle: "Aspiring AI Web Developer and Digital Marketer",
                            description:
                                "An aspiring web developer and digital marketer interested in AI, cyber security, web technologies and digital growth.",
                            alumniOf: {
                                "@type": "CollegeOrUniversity",
                                name: "Dr. Babasaheb Ambedkar Open University",
                            },
                        },
                        {
                            "@type": "WebSite",
                            name: "Aalok Parekh",
                            url: seoConfig.siteUrl,
                            description: seoConfig.defaultDescription,
                        },
                    ],
                }}
            />
            <Hero />

            <HomeAbout />

            <SkillsSection />

            <HomeServices />

            <HomeCTA />
        </>
    );
}

export default Home;
