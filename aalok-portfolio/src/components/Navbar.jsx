
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { navigationLinks } from "../data/navigation";
import Button from "./Button";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const getLinkClass = ({ isActive }) =>
        `text-sm font-medium transition-colors duration-300 ${isActive
            ? "text-accent"
            : "text-muted hover:text-accent"
        }`;

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-lg">
            <nav className="container-custom flex h-20 items-center justify-between">

                <NavLink
                    to="/"
                    onClick={closeMenu}
                    className="text-xl font-bold tracking-wide text-foreground"
                >
                    AALOK<span className="text-accent">.</span>
                </NavLink>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 lg:flex">
                    {navigationLinks.map((link) => (
                        <NavLink
                            key={link.href}
                            to={link.href}
                            end={link.href === "/"}
                            className={getLinkClass}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>

                <div className="hidden lg:block">
                    <Button to="/contact">
                        Let's Talk
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-lg border border-border p-2 text-foreground lg:hidden"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <FiX size={23} /> : <FiMenu size={23} />}
                </button>

            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-border bg-background px-5 py-5 lg:hidden"
                >
                    <div className="container-custom flex flex-col gap-5">

                        {navigationLinks.map((link) => (
                            <NavLink
                                key={link.href}
                                to={link.href}
                                end={link.href === "/"}
                                onClick={closeMenu}
                                className={getLinkClass}
                            >
                                {link.label}
                            </NavLink>
                        ))}

                        <Button
                            to="/contact"
                            onClick={closeMenu}
                            className="w-full"
                        >
                            Let's Talk
                        </Button>

                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar;
