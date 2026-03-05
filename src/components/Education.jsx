import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const Education = () => {
    const education = [
        {
            degree: "Master of Computer Application",
            institution: "Rathinam Technical Campus",
            period: "2024-2026",
            // description: "Focused on advanced software engineering, cloud computing, and full-stack development.",
        },
        {
            degree: "Bachelor of Computer Application",
            institution: "K.S.Rangasamy College of Arts and Science",
            period: "2021-2024",
            // description: "Foundation in computer science, database management, and web programming.",
        },
    ];

    return (
        <section id="education" className="py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-gray-900 dark:text-white">Academic Journey</h2>
                    <div className="w-24 h-2 bg-primary mx-auto rounded-full"></div>
                </div>

                <div className="relative border-l-2 border-primary/20 ml-7 md:ml-0">
                    {education.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="mb-12 ml-10 relative"
                        >
                            <div className="absolute -left-[54px] top-2 p-2.5 bg-gray-900 dark:bg-black rounded-full text-white shadow-xl z-20">
                                <GraduationCap size={20} />
                            </div>
                            <div className="bg-white dark:bg-black p-10 rounded-[2.5rem] relative overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-black/5 dark:border-white/5">
                                {/* Watermark */}
                                <div className="absolute top-0 right-0 p-12 text-primary dark:text-white opacity-[0.15] dark:opacity-[0.05] group-hover:scale-110 group-hover:opacity-[0.18] dark:group-hover:opacity-[0.08] transition-all duration-700">
                                    <GraduationCap size={160} />
                                </div>

                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 text-primary font-bold mb-4 bg-primary/5 dark:bg-primary/10 w-fit px-4 py-1.5 rounded-full text-sm">
                                        <Calendar size={16} />
                                        <span>{item.period}</span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-black mb-3 tracking-tight text-gray-900 dark:text-white">
                                        {item.degree}
                                    </h3>
                                    <p className="text-xl font-bold text-gray-500 dark:text-gray-400 mb-6">
                                        {item.institution}
                                    </p>
                                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-lg max-w-2xl">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
