
import { FiArrowUpRight } from "react-icons/fi";
import Button from "../Button";

const interests = [
    "Cyber Security",
    "Artificial Intelligence",
    "Web Development",
    "Digital Marketing",
];

function HomeAbout() {
    return (
        <section
            id="home-introduction"
            className="border-b border-border py-24"
        >
            <div className="container-custom grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                        01 / About Me
                    </p>

                    <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
                        Curious Mind.
                        <span className="block text-muted">
                            Continuous Learning.
                        </span>
                    </h2>
                </div>

                <div>
                    <p className="text-lg leading-9 text-muted">
                        I am an aspiring Web Developer and Digital Marketer with a strong interest in technology, cybersecurity, and artificial intelligence. I enjoy exploring innovative digital solutions, solving real-world problems, and understanding how technology can drive business growth.
                    </p>

                    <p className="mt-5 leading-8 text-muted">
                        I am currently pursuing BSCCS with a Specialization in Cyber Security from BAOU while continuously developing my skills through hands-on learning, practical experience, and personal projects. My goal is to combine creativity, technical knowledge, and innovation to build meaningful digital experiences and impactful solutions.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        {interests.map((interest) => (
                            <span
                                key={interest}
                                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted"
                            >
                                {interest}
                            </span>
                        ))}
                    </div>

                    <div className="mt-9">
                        <Button to="/about" variant="secondary">
                            More About Me
                            <FiArrowUpRight size={17} />
                        </Button>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default HomeAbout;
