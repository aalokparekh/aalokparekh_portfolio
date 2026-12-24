
import { FiArrowUpRight } from "react-icons/fi";
import { socialLinks } from "../../data/contact";

function ContactSocials() {
    return (
        <div className="mt-8">
            <h3 className="text-sm font-semibold text-foreground">
                Find me online
            </h3>

            <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-muted transition hover:border-accent hover:text-accent"
                    >
                        {social.name}
                        <FiArrowUpRight aria-hidden="true" />
                    </a>
                ))}
            </div>
        </div>
    );
}

export default ContactSocials;
