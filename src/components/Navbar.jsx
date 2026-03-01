import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const [isDark, setIsDark] = useState(() => {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("theme");
            if (saved) return saved === "dark";
            return window.matchMedia("(prefers-color-scheme: dark)").matches;
        }
        return true;
    });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -70% 0px",
            threshold: 0,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        const sections = ["home", "about", "projects", "contact"];

        sections.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) {
            root.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [isDark]);

    const navLinks = [
        { name: "Home", href: "#home", id: "home" },
        { name: "About", href: "#about", id: "about" },
        { name: "Projects", href: "#projects", id: "projects" },
        { name: "Contact", href: "#contact", id: "contact" },
    ];

    return (
        <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${scrolled ? "w-[90%] max-w-4xl" : "w-[95%] max-w-5xl"}`}>
            <div className={`bg-white/80 dark:bg-[#111111]/90 backdrop-blur-xl px-6 py-3 rounded-full flex items-center justify-between shadow-2xl border border-black/5 dark:border-white/5`}>
                <div className="flex-shrink-0">
                    <span className="text-2xl font-black bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent tracking-tighter">Sudeep.</span>
                </div>

                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`px-4 py-2 rounded-full text-sm font-bold transition-all relative group ${activeSection === link.id
                                ? "bg-primary/10 text-primary"
                                : "hover:text-primary hover:bg-primary/5"
                                }`}
                        >
                            {link.name}
                            {activeSection === link.id && (
                                <motion.span
                                    layoutId="activePill"
                                    className="absolute inset-0 bg-primary/10 rounded-full -z-10"
                                    transition={{ type: "spring", duration: 0.5 }}
                                />
                            )}
                        </a>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="p-2.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors flex items-center justify-center border border-transparent hover:border-primary/20"
                    >
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <a
                        href="/resume.pdf"
                        download
                        className="flex items-center gap-2 bg-gray-900 dark:bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-black dark:hover:bg-blue-700 transition-all shadow-lg shadow-gray-900/10 dark:shadow-blue-600/20"
                    >
                        Resume <FileText size={16} />
                    </a>
                </div>

                <div className="md:hidden flex items-center gap-3">
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 rounded-full hover:text-primary transition-colors border border-transparent"
                    >
                        {isOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-full left-0 right-0 mt-4 mx-2"
                    >
                        <div className="glass rounded-[2rem] p-6 shadow-2xl border border-white/20 dark:border-white/10 flex flex-col gap-2 text-center">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`py-4 rounded-2xl text-lg font-bold transition-all ${activeSection === link.id
                                        ? "bg-primary/10 text-primary"
                                        : "hover:bg-primary/5"
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href="/resume.pdf"
                                download
                                className="mt-4 bg-gray-900 dark:bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-gray-900/10 dark:shadow-blue-600/20"
                            >
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
