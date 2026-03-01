import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] -z-10 animate-pulse delay-700"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-400/5 rounded-full blur-[150px] -z-10 animate-pulse delay-1000"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >


                    <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">
                        I'm <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Sudeep</span>
                    </h1>

                    <div className="flex justify-center mb-10">
                        <div className="px-8 py-4 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl rounded-[1rem] border border-black/5 dark:border-white/5 shadow-2xl">
                            <h2 className="text-2xl md:text-4xl font-black flex items-center gap-3 text-gray-900 dark:text-white">
                                <span className="relative">
                                    <span className="invisible">Front-end Developer</span>
                                    <span className="typing-animation text-primary absolute left-0 top-0">Front-end Developer</span>
                                </span>
                            </h2>
                        </div>
                    </div>

                    <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mb-12 leading-relaxed font-medium">
                        Crafting high-performance, beautiful web experiences with a focus on
                        clean code and user-centric design.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <a
                            href="#projects"
                            className="group px-8 py-4 bg-primary dark:bg-black text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 dark:hover:bg-gray-900 transition-all shadow-lg shadow-primary/25 hover:scale-105 active:scale-95 border border-transparent dark:border-white/10"
                        >
                            <span className="text-white">View My Work</span> <ArrowRight size={20} className="text-white group-hover:translate-x-1 transition-transform" />
                        </a>
                        <div className="flex items-center gap-3">
                            <a href="https://github.com/sudeep0608" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-2xl hover:text-primary hover:bg-white dark:hover:bg-gray-800 transition-all border border-white/10 shadow-lg">
                                <Github size={24} />
                            </a>
                            <a href="https://www.linkedin.com/in/sudeeprmca/" target="_blank" rel="noopener noreferrer" className="p-4 glass rounded-2xl hover:text-primary hover:bg-white dark:hover:bg-gray-800 transition-all border border-white/10 shadow-lg">
                                <Linkedin size={24} />
                            </a>
                            <a href="#"className="p-4 glass rounded-2xl hover:text-primary hover:bg-white dark:hover:bg-gray-800 transition-all border border-white/10 shadow-lg">
                                <Mail size={24} />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>


        </section>
    );
};

export default Hero;
