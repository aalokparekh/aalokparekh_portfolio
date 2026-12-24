
import { Link } from "react-router-dom";
import { navigationLinks } from "../data/navigation";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-background">
            <div className="container-custom py-10">

                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

                    <div>
                        <Link
                            to="/"
                            className="text-xl font-bold tracking-wide text-foreground"
                        >
                            AALOK<span className="text-accent">.</span>
                        </Link>

                        <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                            Building digital experiences through web development,
                            AI-assisted workflows and digital marketing.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                        {navigationLinks.map((link) => (
                            <Link
                                key={link.href}
                                to={link.href}
                                className="text-sm text-muted transition-colors hover:text-accent"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                </div>

                <div className="mt-8 border-t border-border pt-6">
                    <p className="text-center text-sm text-muted">
                        © {currentYear} Aalok Parekh. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
