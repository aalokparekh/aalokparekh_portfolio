
import { FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { contactInfo } from "../../data/contact";

function ContactInfo() {
    const information = [
        {
            icon: FiMail,
            title: "Email Address",
            value: contactInfo.email,
            link: `mailto:${contactInfo.email}`,
        },
        {
            icon: FiMapPin,
            title: "Location",
            value: contactInfo.location,
        },
        {
            icon: FiClock,
            title: "Availability",
            value: contactInfo.availability,
        },
    ];

    return (
        <div className="space-y-5">
            {information.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-accent/40"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-xl text-accent">
                            <Icon />
                        </div>

                        <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-foreground">
                                {item.title}
                            </h3>

                            {item.link ? (
                                <a
                                    href={item.link}
                                    className="mt-2 block break-all text-sm leading-6 text-muted transition hover:text-accent"
                                >
                                    {item.value}
                                </a>
                            ) : (
                                <p className="mt-2 text-sm leading-6 text-muted">
                                    {item.value}
                                </p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ContactInfo;
