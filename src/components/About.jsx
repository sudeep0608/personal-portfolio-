import { motion } from "framer-motion";
import { Code2, Layout, Settings2, User, FileText } from "lucide-react";
import profileImg from "../assets/sudeep.jpeg";
import ElectricBorder from "./ElectricBorder/ElectricBorder";

const About = () => {
    const categories = [
        {
            title: "Language",
            icon: <Code2 className="text-primary" size={24} />,
            skills: [
                { name: "Javascript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
                { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
            ],
        },
        {
            title: "Frontend",
            icon: <Layout className="text-primary" size={24} />,
            skills: [
                { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
                { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
                { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
                { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
                { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
            ],
        },
        {
            title: "Tools",
            icon: <Settings2 className="text-primary" size={24} />,
            skills: [
                { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
                { name: "GitHub", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg" },
                { name: "Ubuntu", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-plain.svg" },
            ],
        },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* About Me Section */}
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
                    {/* Photo Section - Now on Left */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative max-w-[300px] sm:max-w-md mx-auto lg:mx-0"
                    >
                        <motion.div
                            className="aspect-square rounded-full relative z-10 cursor-pointer"
                            whileHover={{ scale: 1.05, rotateZ: 2 }}
                            whileTap={{ scale: 0.95 }}
                            onMouseMove={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                const centerX = rect.width / 2;
                                const centerY = rect.height / 2;
                                const rotateX = (y - centerY) / 10;
                                const rotateY = (centerX - x) / 10;
                                e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <ElectricBorder borderRadius={999} speed={2} color="var(--color-primary)" chaos={0.35}>
                                <img
                                    src={profileImg}
                                    alt="Profile"
                                    className="w-full h-full object-cover rounded-full border-4 border-primary/10 shadow-2xl"
                                />
                            </ElectricBorder>
                        </motion.div>
                        <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
                        <div className="absolute -top-8 -right-8 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10"></div>
                    </motion.div>

                    {/* Text Section - Now on Right */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
                    >
                        <div className="flex items-center justify-center lg:justify-start gap-3 text-primary font-black mb-6 uppercase tracking-[0.2em] text-xs">

                            <span>About Me</span>
                            <span className="w-8 h-[2px] bg-primary"></span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 leading-[1.1] tracking-tighter text-gray-900 dark:text-white">
                            Hi, I'm <span className="text-primary">Sudeep</span>
                        </h2>
                        <div className="space-y-4 text-lg text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                            <p>
                                A passionate front-end developer pursuing <span className="text-gray-900 dark:text-white font-bold">MCA at Rathinam Technical Campus</span>.
                            </p>
                            <p>
                                I build high-performance, beautiful web experiences focused on clean code and user-centric design.
                            </p>
                            <p>
                                Turning complex problems into simple, intuitive solutions — one line of code at a time.
                            </p>
                        </div>
                        <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-6">
                            <a
                                href="/resume.pdf"
                                download
                                className="group relative px-8 py-4 bg-[#333] dark:bg-black text-white font-bold rounded-xl transition-all hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 shadow-[6px_6px_0_0_#000] dark:shadow-[6px_6px_0_0_#333] hover:shadow-[10px_10px_0_0_#000] dark:hover:shadow-[10px_10px_0_0_#333] border border-transparent dark:border-white/10"
                            >
                                <span className="flex items-center gap-2 text-white">
                                    Download Resume <FileText size={20} className="text-white group-hover:rotate-12 transition-transform" />
                                </span>
                            </a>
                        </div>
                    </motion.div>
                </div>

                {/* Skills Section */}
                <div id="skills" className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical Skills</h2>
                    <div className="w-24 h-2 bg-primary mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg">
                        The technologies and tools I use to bring ideas to life.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gradient-to-br from-[#f8f9fa] to-[#f0f0f1] dark:from-[#000000] dark:to-[#080808] p-10 rounded-[3rem] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-white dark:border-white/5"
                        >
                            <div className="mb-8 p-4 bg-white dark:bg-white/5 rounded-[1.25rem] w-fit shadow-md border border-black/5 dark:border-white/5">
                                <div className="text-primary">
                                    {category.icon}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white tracking-tight">{category.title}</h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill.name}
                                        className="flex items-center gap-3 px-5 py-2.5 bg-white dark:bg-white/5 rounded-xl text-sm font-bold shadow-sm border border-black/5 dark:border-white/5 text-gray-800 dark:text-gray-100 transition-colors hover:border-primary/30 cursor-default"
                                    >
                                        <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain" />
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
