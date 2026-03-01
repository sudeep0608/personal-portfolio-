const Footer = () => {
    const quickLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Education", href: "#education" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <footer className="py-16 bg-[#0a0a0a] border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* 3-column layout */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-6">

                    {/* Col 1 – Bio */}
                    <div className="flex flex-col items-center md:items-start text-center md:text-left md:max-w-[260px]">
                        <span className="text-3xl font-black bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent tracking-tighter">
                            Sudeep.
                        </span>
                        <p className="mt-4 text-gray-500 font-medium max-w-[280px]">
                            A passionate front-end developer focused on creating beautiful and user-friendly web page.
                        </p>
                    </div>

                    {/* Col 2 – Quick Links */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <h4 className="font-black uppercase text-xs tracking-widest text-gray-600">Quick Links</h4>
                        <ul className="flex flex-col items-center md:items-start gap-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-gray-400 hover:text-white transition-all font-bold duration-300"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 – Contact Info */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <h4 className="font-black uppercase text-xs tracking-widest text-gray-600">Contact</h4>
                        <ul className="flex flex-col items-center md:items-start gap-y-3 text-sm text-gray-400 text-center md:text-left">
                            <li>
                                <a href="mailto:sudeep@email.com" className="hover:text-white transition-colors duration-300 break-all">
                                    sudeepr0608@gmail.com
                                </a>
                            </li>
                            <li>
                                <a href="tel:+919999999999" className="hover:text-white transition-colors duration-300">
                                    +91 81108 49425
                                </a>
                            </li>
                            <li className="text-gray-500">India</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom copyright – centered */}
                <div className="mt-12 md:mt-16 pt-8 border-t border-white/5 flex justify-center items-center text-sm text-gray-500">
                    <p className="font-medium text-center">© {new Date().getFullYear()} Sudeep. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
