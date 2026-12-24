import SEO from "../components/SEO";
import { motion, useReducedMotion } from "framer-motion";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";
import ContactSocials from "../components/contact/ContactSocials";

function Contact() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="min-h-screen bg-background pb-24 pt-32">
            <SEO
                title="Contact"
                description="Contact Aalok Parekh to discuss website development, digital marketing, collaboration and entry-level opportunities."
                path="/contact"
            />
            <div className="container-custom">

                {/* Page Heading */}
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
                        Get In Touch
                    </p>

                    <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                        Let's build something{" "}
                        <span className="text-accent">meaningful.</span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
                        I'm open to discussing web development, digital marketing,
                        learning opportunities and creative collaborations.
                        Feel free to get in touch.
                    </p>
                </motion.div>

                {/* Contact Layout */}
                <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">

                    {/* Contact Information */}
                    <motion.div
                        initial={
                            shouldReduceMotion
                                ? false
                                : { opacity: 0, x: -20 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.5,
                        }}
                    >
                        <h2 className="mb-6 text-2xl font-bold text-foreground">
                            Contact Information
                        </h2>

                        <ContactInfo />

                        <ContactSocials />

                        <div className="mt-8 rounded-xl border border-accent/20 bg-accent/5 p-6">
                            <p className="text-sm font-semibold text-accent">
                                Let's connect
                            </p>

                            <p className="mt-3 text-sm leading-7 text-muted">
                                Whether you have a question, an idea or an opportunity,
                                I'm happy to hear from you.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={
                            shouldReduceMotion
                                ? false
                                : { opacity: 0, x: 20 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.5,
                        }}
                    >
                        <ContactForm />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
