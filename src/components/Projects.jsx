import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";

const Projects = () => {
    const projects = [
        {
            title: "Task Management App",
            description: "A collaborative tools for managing team tasks with real-time updates.",
            tags: ["React", "Firebase", "Tailwind"],
            image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2064&auto=format&fit=crop",
            link: "#",
            github: "#",
        },
        {
            title: "E-commerce Interface",
            description: "A premium shopping experience with smooth animations and dynamic cart.",
            tags: ["React", "Framer Motion", "Stripe"],
            image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop",
            link: "#",
            github: "#",
        },
        {
            title: "AI Portfolio Builder",
            description: "An automated tool that generates professional portfolios from Markdown.",
            tags: ["React", "Node.js", "GPT API"],
            image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2064&auto=format&fit=crop",
            link: "#",
            github: "#",
        },
        {
            title: "Weather Dashboard",
            description: "A beautiful real-time weather dashboard with charts and location search.",
            tags: ["React", "OpenWeather API", "Chart.js"],
            image: "https://images.unsplash.com/photo-1504608524841-42584120d693?q=80&w=2065&auto=format&fit=crop",
            link: "#",
            github: "#",
        },
    ];

    const [current, setCurrent] = useState(0);
    const wheelCooldown = useRef(false);
    const carouselRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const dragStartX = useRef(0);
    const dragDelta = useRef(0);
    const total = projects.length;

    const prev = useCallback(() => {
        setCurrent((c) => (c - 1 + total) % total);
    }, [total]);

    const next = useCallback(() => {
        setCurrent((c) => (c + 1) % total);
    }, [total]);

    // Keyboard navigation
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [prev, next]);

    // Mouse-wheel navigation
    useEffect(() => {
        const el = carouselRef.current;
        if (!el) return;
        const onWheel = (e) => {
            // Only hijack horizontal wheel OR when the pointer is inside the section
            const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            if (Math.abs(delta) < 5) return;
            e.preventDefault();
            if (wheelCooldown.current) return;
            wheelCooldown.current = true;
            delta > 0 ? next() : prev();
            setTimeout(() => { wheelCooldown.current = false; }, 600);
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, [prev, next]);

    // Drag / swipe handlers
    const onDragStart = (e) => {
        setIsDragging(false);
        dragStartX.current = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
        dragDelta.current = 0;
    };
    const onDragMove = (e) => {
        const clientX = e.type === "touchmove" ? e.touches[0].clientX : e.clientX;
        dragDelta.current = clientX - dragStartX.current;
        if (Math.abs(dragDelta.current) > 5) setIsDragging(true);
    };
    const onDragEnd = () => {
        if (Math.abs(dragDelta.current) > 60) {
            dragDelta.current < 0 ? next() : prev();
        }
        setIsDragging(false);
        dragDelta.current = 0;
    };

    // Visible indices: prev, current, next
    const getIdx = (offset) => ((current + offset) % total + total) % total;

    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-gray-900 dark:text-white">
                        Featured Projects
                    </h2>
                    <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
                    <p className="text-gray-500 dark:text-gray-400 mt-4 font-medium">
                        Slide through my recent work
                    </p>
                </div>

                {/* Carousel container */}
                <div
                    ref={carouselRef}
                    className="relative select-none"
                    onMouseDown={onDragStart}
                    onMouseMove={isDragging ? onDragMove : undefined}
                    onMouseUp={onDragEnd}
                    onMouseLeave={onDragEnd}
                    onTouchStart={onDragStart}
                    onTouchMove={onDragMove}
                    onTouchEnd={onDragEnd}
                >
                    {/* Cards track */}
                    <div className="flex items-center justify-center gap-6 py-8 overflow-hidden">
                        {/* Previous card (peeking) */}
                        <motion.div
                            key={`prev-${current}`}
                            initial={{ opacity: 0, x: -60, scale: 0.85 }}
                            animate={{ opacity: 0.45, x: 0, scale: 0.88 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="hidden md:block flex-shrink-0 w-72 cursor-pointer"
                            onClick={prev}
                        >
                            <ProjectCard project={projects[getIdx(-1)]} muted />
                        </motion.div>

                        {/* Active card */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, scale: 0.9, x: 40 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9, x: -40 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="flex-shrink-0 w-full max-w-md md:max-w-lg"
                                style={{ cursor: isDragging ? "grabbing" : "grab" }}
                            >
                                <ProjectCard project={projects[current]} active />
                            </motion.div>
                        </AnimatePresence>

                        {/* Next card (peeking) */}
                        <motion.div
                            key={`next-${current}`}
                            initial={{ opacity: 0, x: 60, scale: 0.85 }}
                            animate={{ opacity: 0.45, x: 0, scale: 0.88 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="hidden md:block flex-shrink-0 w-72 cursor-pointer"
                            onClick={next}
                        >
                            <ProjectCard project={projects[getIdx(1)]} muted />
                        </motion.div>
                    </div>

                    {/* Arrow buttons */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-white dark:bg-black border border-black/10 dark:border-white/10 rounded-full shadow-xl hover:scale-110 hover:shadow-2xl hover:border-primary/30 transition-all active:scale-95 text-gray-700 dark:text-gray-200"
                        aria-label="Previous project"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-white dark:bg-black border border-black/10 dark:border-white/10 rounded-full shadow-xl hover:scale-110 hover:shadow-2xl hover:border-primary/30 transition-all active:scale-95 text-gray-700 dark:text-gray-200"
                        aria-label="Next project"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Dot indicators */}
                <div className="flex justify-center gap-3 mt-6">
                    {projects.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            className={`h-2 rounded-full transition-all duration-300 ${i === current
                                ? "w-8 bg-primary"
                                : "w-2 bg-gray-300 dark:bg-gray-700 hover:bg-primary/50"
                                }`}
                            aria-label={`Go to project ${i + 1}`}
                        />
                    ))}
                </div>

                {/* Counter */}
                <p className="text-center mt-4 text-sm font-bold text-gray-400 dark:text-gray-600 tabular-nums">
                    {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </p>
            </div>
        </section>
    );
};

const ProjectCard = ({ project, active, muted }) => (
    <div
        className={`bg-white dark:bg-black rounded-[2.5rem] overflow-hidden shadow-xl border transition-all duration-500 ${active
            ? "border-black/8 dark:border-white/8 shadow-2xl"
            : "border-black/5 dark:border-white/5"
            } ${muted ? "pointer-events-none" : "group"}`}
    >
        <div className="relative h-56 overflow-hidden">
            <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover transition-transform duration-700 ${active ? "group-hover:scale-110" : ""}`}
                draggable={false}
            />
            {active && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                    <a
                        href={project.github}
                        className="p-4 bg-white/90 dark:bg-black/90 rounded-full hover:scale-110 active:scale-95 transition-all text-gray-900 dark:text-white shadow-xl"
                    >
                        <Github size={22} />
                    </a>
                    <a
                        href={project.link}
                        className="p-4 bg-white/90 dark:bg-black/90 rounded-full hover:scale-110 active:scale-95 transition-all text-gray-900 dark:text-white shadow-xl"
                    >
                        <ExternalLink size={22} />
                    </a>
                </div>
            )}
        </div>
        <div className="p-7">
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                    <span
                        key={tag}
                        className="text-[11px] uppercase tracking-widest font-black text-primary bg-primary/5 dark:bg-primary/10 px-3 py-1.5 rounded-lg"
                    >
                        {tag}
                    </span>
                ))}
            </div>
            <h3 className="text-xl font-black mb-2 text-gray-900 dark:text-white tracking-tight">
                {project.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                {project.description}
            </p>
            {active && (
                <a
                    href={project.link}
                    className="group/btn inline-flex items-center gap-2 font-bold text-primary transition-all"
                >
                    <span>View Case Study</span>
                    <ExternalLink
                        size={16}
                        className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                    />
                </a>
            )}
        </div>
    </div>
);

export default Projects;
