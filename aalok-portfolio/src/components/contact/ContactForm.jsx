
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    FiSend,
    FiCheckCircle,
    FiAlertCircle,
    FiX,
    FiArrowRight,
} from "react-icons/fi";

// ----------------------------------
// Environment Variables
// ----------------------------------

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID;

const TURNSTILE_SITE_KEY = import.meta.env
    .VITE_CLOUDFLARE_TURNSTILE_SITE_KEY;

const TURNSTILE_SCRIPT_ID = "cloudflare-turnstile-script";

const initialForm = {
    name: "",
    email: "",
    subject: "",
    message: "",
};

// ----------------------------------
// Thank You Popup
// ----------------------------------

function ThankYouPopup({ onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 25 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.35 }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="thank-you-title"
                onClick={(event) => event.stopPropagation()}
                className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#303744] bg-[#11151D] p-8 text-center shadow-2xl sm:p-10"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close popup"
                    className="absolute right-5 top-5 rounded-full p-2 text-[#A1AAB8] transition-colors hover:bg-[#151A23] hover:text-white"
                >
                    <FiX size={20} />
                </button>

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                        delay: 0.15,
                        type: "spring",
                        stiffness: 180,
                    }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-green-400/30 bg-green-400/10"
                >
                    <FiCheckCircle className="text-5xl text-green-400" />
                </motion.div>

                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#70C7FF]">
                    Message Received
                </p>

                <h2
                    id="thank-you-title"
                    className="mt-3 text-2xl font-bold text-[#F1F5F9] sm:text-3xl"
                >
                    Message Sent Successfully!
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#A1AAB8]">
                    Thank you for reaching out. I appreciate your
                    interest and will get back to you as soon as possible.
                </p>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#70C7FF] px-6 py-3.5 font-semibold text-[#090B10] transition-colors hover:bg-[#A5DEFF]"
                >
                    Back to Website
                    <FiArrowRight />
                </button>

                <p className="mt-5 text-xs text-[#8D98A8]">
                    Thank you for your time!
                </p>
            </motion.div>
        </motion.div>
    );
}

// ----------------------------------
// Contact Form
// ----------------------------------

function ContactForm() {
    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle");
    const [statusMessage, setStatusMessage] = useState("");

    const [showThankYou, setShowThankYou] = useState(false);

    // Cloudflare states
    const [turnstileToken, setTurnstileToken] = useState("");
    const [turnstileError, setTurnstileError] = useState("");

    const turnstileContainerRef = useRef(null);
    const turnstileWidgetIdRef = useRef(null);

    const isLoading = status === "loading";

    // ----------------------------------
    // Cloudflare Turnstile Integration
    // ----------------------------------

    useEffect(() => {
        if (!TURNSTILE_SITE_KEY) {
            setTurnstileError(
                "Turnstile Site Key is missing. Please check your .env file."
            );
            return;
        }

        let cancelled = false;
        let script = null;

        const handleScriptError = () => {
            if (!cancelled) {
                setTurnstileError(
                    "Cloudflare verification failed to load. Please refresh the page."
                );
            }
        };

        const renderTurnstile = () => {
            if (
                cancelled ||
                !turnstileContainerRef.current ||
                !window.turnstile ||
                turnstileWidgetIdRef.current !== null
            ) {
                return;
            }

            try {
                const widgetId = window.turnstile.render(
                    turnstileContainerRef.current,
                    {
                        sitekey: TURNSTILE_SITE_KEY,
                        theme: "dark",

                        callback: (token) => {
                            setTurnstileToken(token);
                            setTurnstileError("");
                        },

                        "expired-callback": () => {
                            setTurnstileToken("");
                            setTurnstileError(
                                "Verification expired. Please verify again."
                            );
                        },

                        "error-callback": () => {
                            setTurnstileToken("");
                            setTurnstileError(
                                "Verification failed. Please refresh the page."
                            );
                        },
                    }
                );

                turnstileWidgetIdRef.current = widgetId;
            } catch (error) {
                console.error("Turnstile render error:", error);

                setTurnstileError(
                    "Unable to load security verification. Please refresh the page."
                );
            }
        };

        script = document.getElementById(TURNSTILE_SCRIPT_ID);

        if (window.turnstile) {
            renderTurnstile();
        } else if (script) {
            script.addEventListener("load", renderTurnstile);
            script.addEventListener("error", handleScriptError);
        } else {
            script = document.createElement("script");

            script.id = TURNSTILE_SCRIPT_ID;
            script.src =
                "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
            script.async = true;
            script.defer = true;

            script.addEventListener("load", renderTurnstile);
            script.addEventListener("error", handleScriptError);

            document.head.appendChild(script);
        }

        return () => {
            cancelled = true;

            script?.removeEventListener("load", renderTurnstile);
            script?.removeEventListener("error", handleScriptError);

            if (
                turnstileWidgetIdRef.current !== null &&
                window.turnstile
            ) {
                window.turnstile.remove(
                    turnstileWidgetIdRef.current
                );

                turnstileWidgetIdRef.current = null;
            }
        };
    }, []);

    // ----------------------------------
    // Reset Turnstile
    // ----------------------------------

    const resetTurnstile = () => {
        if (
            window.turnstile &&
            turnstileWidgetIdRef.current !== null
        ) {
            window.turnstile.reset(
                turnstileWidgetIdRef.current
            );
        }

        setTurnstileToken("");
    };

    // ----------------------------------
    // Handle Input Changes
    // ----------------------------------

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));

        if (status !== "idle") {
            setStatus("idle");
            setStatusMessage("");
        }
    };

    // ----------------------------------
    // Form Validation
    // ----------------------------------

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Please enter your name.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!formData.subject.trim()) {
            newErrors.subject = "Please enter a subject.";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Please enter your message.";
        } else if (formData.message.trim().length < 10) {
            newErrors.message =
                "Message must be at least 10 characters.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // ----------------------------------
    // Submit Form
    // ----------------------------------

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoading) return;

        if (!validateForm()) return;

        if (!FORM_ID) {
            setStatus("error");
            setStatusMessage(
                "Form configuration is missing. Please check your Formspree ID."
            );
            return;
        }

        if (!TURNSTILE_SITE_KEY) {
            setStatus("error");
            setStatusMessage(
                "Security verification is not configured."
            );
            return;
        }

        if (!turnstileToken) {
            setTurnstileError(
                "Please complete the security verification before submitting."
            );
            return;
        }

        setStatus("loading");
        setStatusMessage("");

        try {
            // Collect all form fields
            const submissionData = new FormData(event.currentTarget);

            // Add Cloudflare verification token
            submissionData.set(
                "cf-turnstile-response",
                turnstileToken
            );

            const response = await fetch(
                `https://formspree.io/f/${FORM_ID}`,
                {
                    method: "POST",
                    headers: {
                        Accept: "application/json",
                    },
                    body: submissionData,
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    result?.errors?.[0]?.message ||
                    "Unable to send your message. Please try again."
                );
            }

            // Successful submission
            setFormData(initialForm);
            setErrors({});
            setStatus("success");

            resetTurnstile();

            // Show popup only after successful submission
            setShowThankYou(true);

        } catch (error) {
            console.error("Contact form submission error:", error);

            setStatus("error");

            setStatusMessage(
                error.message ||
                "Something went wrong. Please try again later."
            );

            // Turnstile tokens are single-use
            resetTurnstile();
        }
    };

    // ----------------------------------
    // Input Styles
    // ----------------------------------

    const inputClass = (field) =>
        `w-full rounded-xl border bg-[#151A23] px-4 py-3 text-[#F1F5F9] outline-none transition-colors placeholder:text-[#8D98A8] focus:border-[#70C7FF] ${errors[field]
            ? "border-red-500"
            : "border-[#303744]"
        }`;

    // ----------------------------------
    // UI
    // ----------------------------------

    return (
        <>
            <div className="rounded-2xl border border-[#303744] bg-[#11151D] p-6 sm:p-8">

                {/* Header */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-medium uppercase tracking-widest text-[#70C7FF]">
                        Contact
                    </p>

                    <h2 className="text-2xl font-semibold text-[#F1F5F9] sm:text-3xl">
                        Send a Message
                    </h2>

                    <p className="mt-3 text-[#A1AAB8]">
                        Let's start a conversation. Feel free to share
                        your questions, ideas or project requirements.
                    </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>

                    {/* Name */}
                    <div className="mb-5">
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-[#F1F5F9]"
                        >
                            Your Name
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            maxLength={80}
                            autoComplete="name"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                                errors.name ? "name-error" : undefined
                            }
                            className={inputClass("name")}
                        />

                        {errors.name && (
                            <p
                                id="name-error"
                                className="mt-2 text-sm text-red-400"
                            >
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="mb-5">
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-[#F1F5F9]"
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            maxLength={120}
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                                errors.email ? "email-error" : undefined
                            }
                            className={inputClass("email")}
                        />

                        {errors.email && (
                            <p
                                id="email-error"
                                className="mt-2 text-sm text-red-400"
                            >
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Subject */}
                    <div className="mb-5">
                        <label
                            htmlFor="subject"
                            className="mb-2 block text-sm font-medium text-[#F1F5F9]"
                        >
                            Subject
                        </label>

                        <input
                            id="subject"
                            name="subject"
                            type="text"
                            value={formData.subject}
                            onChange={handleChange}
                            placeholder="Enter message subject"
                            maxLength={150}
                            aria-invalid={Boolean(errors.subject)}
                            aria-describedby={
                                errors.subject ? "subject-error" : undefined
                            }
                            className={inputClass("subject")}
                        />

                        {errors.subject && (
                            <p
                                id="subject-error"
                                className="mt-2 text-sm text-red-400"
                            >
                                {errors.subject}
                            </p>
                        )}
                    </div>

                    {/* Message */}
                    <div className="mb-5">
                        <label
                            htmlFor="message"
                            className="mb-2 block text-sm font-medium text-[#F1F5F9]"
                        >
                            Your Message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows={6}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Write your message here..."
                            maxLength={3000}
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={
                                errors.message
                                    ? "message-error"
                                    : "message-count"
                            }
                            className={`${inputClass("message")} resize-y`}
                        />

                        <div className="mt-2 flex items-center justify-between gap-3">
                            {errors.message ? (
                                <p
                                    id="message-error"
                                    className="text-sm text-red-400"
                                >
                                    {errors.message}
                                </p>
                            ) : (
                                <p className="text-xs text-[#8D98A8]">
                                    Minimum 10 characters
                                </p>
                            )}

                            <p
                                id="message-count"
                                className="shrink-0 text-xs text-[#8D98A8]"
                            >
                                {formData.message.length}/3000
                            </p>
                        </div>
                    </div>

                    {/* Cloudflare Turnstile */}
                    <div className="mb-5">
                        <p className="mb-3 text-sm font-medium text-[#F1F5F9]">
                            Security Verification
                        </p>

                        {TURNSTILE_SITE_KEY ? (
                            <div
                                ref={turnstileContainerRef}
                                className="min-h-[65px]"
                            />
                        ) : (
                            <p className="text-sm text-red-400">
                                Turnstile Site Key is missing.
                            </p>
                        )}

                        {turnstileError && (
                            <p
                                role="alert"
                                className="mt-2 text-sm text-red-400"
                            >
                                {turnstileError}
                            </p>
                        )}
                    </div>

                    {/* Error Message */}
                    {status === "error" && (
                        <div
                            role="alert"
                            className="mb-5 flex gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400"
                        >
                            <FiAlertCircle className="mt-0.5 shrink-0 text-xl" />

                            <p className="text-sm leading-relaxed">
                                {statusMessage}
                            </p>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#70C7FF] px-6 py-3.5 font-semibold text-[#090B10] transition-colors hover:bg-[#A5DEFF] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? (
                            <>
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#090B10] border-t-transparent" />
                                Sending Message...
                            </>
                        ) : (
                            <>
                                <FiSend />
                                Send Message
                            </>
                        )}
                    </button>

                    <p className="mt-4 text-center text-xs text-[#8D98A8]">
                        Your information will only be used to respond
                        to your inquiry.
                    </p>
                </form>
            </div>

            {/* Thank You Popup */}
            <AnimatePresence>
                {showThankYou && (
                    <ThankYouPopup
                        onClose={() => setShowThankYou(false)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}

export default ContactForm;
