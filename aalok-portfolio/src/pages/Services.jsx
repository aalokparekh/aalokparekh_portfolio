import SEO from "../components/SEO";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaCode,
  FaBullhorn,
  FaGoogle,
  FaSearch,
  FaShareAlt,
  FaChartLine,
  FaMapMarkerAlt,
  FaArrowRight,
  FaLightbulb,
} from "react-icons/fa";

import PageIntro from "../components/PageIntro";
import Button from "../components/Button";

const services = [
  {
    number: "01",
    icon: FaCode,
    title: "Website Development",
    description:
      "Building modern, responsive and user-friendly websites with clean layouts and a focus on user experience.",
    features: [
      "Responsive Website Design",
      "React.js Development",
      "Landing Pages",
      "Modern UI Implementation",
    ],
  },
  {
    number: "02",
    icon: FaBullhorn,
    title: "Meta Ads",
    description:
      "Learning and applying Meta advertising concepts to help businesses understand audience targeting and campaign planning.",
    features: [
      "Campaign Planning",
      "Audience Research",
      "Ad Copywriting",
      "Campaign Performance Analysis",
    ],
  },
  {
    number: "03",
    icon: FaGoogle,
    title: "Google Ads",
    description:
      "Exploring Google Ads campaign structures and search advertising strategies to reach relevant audiences.",
    features: [
      "Keyword Research",
      "Search Campaign Planning",
      "Ad Copy Preparation",
      "Performance Monitoring",
    ],
  },
  {
    number: "04",
    icon: FaSearch,
    title: "SEO & Local SEO",
    description:
      "Improving website visibility through search engine optimization fundamentals and local search strategies.",
    features: [
      "Keyword Research",
      "On-Page SEO",
      "Local SEO Fundamentals",
      "Google Business Profile Optimization",
    ],
  },
  {
    number: "05",
    icon: FaShareAlt,
    title: "Social Media Planning",
    description:
      "Planning useful social media content to help brands communicate consistently with their target audience.",
    features: [
      "Content Calendar",
      "Post & Reel Ideas",
      "Caption Writing",
      "Content Strategy",
    ],
  },
  {
    number: "06",
    icon: FaChartLine,
    title: "Performance Marketing",
    description:
      "Understanding data-driven marketing concepts and campaign objectives to support measurable digital growth.",
    features: [
      "Campaign Objective Planning",
      "Audience Research",
      "Ad Creative Planning",
      "Basic Performance Analysis",
    ],
  },
  {
    number: "07",
    icon: FaMapMarkerAlt,
    title: "Digital Growth Strategy",
    description:
      "Exploring practical digital marketing approaches that help businesses build their online presence.",
    features: [
      "Online Presence Planning",
      "Competitor Research",
      "Digital Channel Selection",
      "Growth Ideas",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the business, its goals, target audience and requirements.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Research the requirements and prepare a practical approach.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Work on the website or marketing deliverables based on the agreed scope.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Review the work, learn from feedback and identify improvements.",
  },
];

function Services() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.5,
    },
  };

  return (
    <main className="container-custom min-h-screen py-28">
      {/* Introduction */}
      <SEO
        title="Services"
        description="Explore Aalok Parekh's focus areas including website development, Meta Ads, Google Ads, SEO, social media planning and digital marketing."
        path="/services"
      />
      <PageIntro
        eyebrow="WHAT I DO"
        title="Ideas Into Digital Experiences."
        description="Explore the areas of web development and digital marketing that I am learning, practising and building my skills in."
      />

      {/* Services Grid */}
      <section>
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            MY SERVICES
          </span>

          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            Areas I focus on.
          </h2>

          <p className="mt-4 leading-8 text-muted">
            My focus is on combining technology, creativity and
            marketing fundamentals to develop useful digital solutions.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                {...reveal}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background">
                    <Icon className="text-xl text-accent" />
                  </div>

                  <span className="text-sm font-semibold text-muted">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-foreground">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-muted">
                  {service.description}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    What it includes
                  </p>

                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-muted"
                      >
                        <FaArrowRight className="mt-1 shrink-0 text-xs text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Working Process */}
      <section className="mt-24">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            MY WORKING APPROACH
          </span>

          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
            A simple process. A clear direction.
          </h2>

          <p className="mt-4 leading-8 text-muted">
            Every project starts with understanding the requirement
            and moves forward through planning, execution and improvement.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, index) => (
            <motion.div
              key={item.number}
              {...reveal}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              className="rounded-xl border border-border bg-card p-6"
            >
              <span className="text-3xl font-bold text-accent">
                {item.number}
              </span>

              <h3 className="mt-5 text-xl font-semibold text-foreground">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Note */}
      <motion.section
        {...reveal}
        className="mt-24 rounded-xl border border-border bg-card p-8 md:p-10"
      >
        <FaLightbulb className="text-3xl text-accent" />

        <h2 className="mt-5 text-2xl font-bold text-foreground">
          Always learning. Always improving.
        </h2>

        <p className="mt-4 max-w-3xl leading-8 text-muted">
          I am at the beginning of my professional journey. I continue
          to develop my skills through learning, practice assignments
          and personal projects. The services listed here represent
          my areas of focus and developing capabilities.
        </p>
      </motion.section>

      {/* CTA */}
      <section className="mt-24 text-center">
        <h2 className="text-3xl font-bold text-foreground md:text-4xl">
          Have a project in mind?
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-8 text-muted">
          Let's connect and discuss your website or digital marketing
          requirements.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to="/contact">
            Discuss Your Project
          </Button>

          <Button to="/projects" variant="secondary">
            View My Projects
          </Button>
        </div>
      </section>
    </main>
  );
}

export default Services;
