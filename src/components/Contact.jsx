import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-gray-900 dark:text-white">Get In Touch</h2>
                    <div className="w-24 h-2 bg-primary mx-auto rounded-full mb-6"></div>
                    {/* <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-medium">
                        Have a project in mind? Let's talk about how I can help you build something amazing.
                    </p> */}
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1 space-y-6">
                        {[
                            { icon: <Mail size={24} />, title: "Email", value: "sudeepr0608@.com" },
                            { icon: <Phone size={24} />, title: "Phone", value: "+91 81108 49425" },
                            { icon: <MapPin size={24} />, title: "Location", value: "Karur, Tamil Nadu, India" }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white dark:bg-black p-8 rounded-[2rem] flex items-start gap-4 transition-all hover:shadow-xl border border-black/5 dark:border-white/5">
                                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-900 dark:text-white mb-1 uppercase tracking-wider text-xs">{item.title}</h4>
                                    <p className="text-gray-500 dark:text-gray-400 font-bold">{item.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-2">
                        <motion.form
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white dark:bg-black p-10 rounded-[3rem] space-y-8 shadow-xl border border-black/5 dark:border-white/5"
                        >
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-sm font-black ml-1 text-gray-400 uppercase tracking-widest">Your Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-primary/50 outline-none transition-all font-bold text-gray-900 dark:text-white"
                                        placeholder="Enter You Name "
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-black ml-1 text-gray-400 uppercase tracking-widest">Email Address</label>
                                    <input
                                        type="email"
                                        className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-primary/50 outline-none transition-all font-bold text-gray-900 dark:text-white"
                                        placeholder="example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-black ml-1 text-gray-400 uppercase tracking-widest">Subject</label>
                                <input
                                    type="text"
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-primary/50 outline-none transition-all font-bold text-gray-900 dark:text-white"
                                    placeholder="How can I help you?"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-black ml-1 text-gray-400 uppercase tracking-widest">Message</label>
                                <textarea
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-transparent focus:border-primary/50 outline-none transition-all font-bold text-gray-900 dark:text-white min-h-[180px] resize-none"
                                    placeholder="Tell me about your project..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className={`w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] hover:shadow-2xl bg-black text-white dark:bg-white dark:text-black hover:bg-blue-600 dark:hover:bg-blue-600 dark:hover:text-white hover:shadow-blue-500/30`}
                            >
                                Send Message <Send size={22} />
                            </button>
                        </motion.form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
