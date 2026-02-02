import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Orchard', href: '#orchard' },
        { name: 'Seasonal Boxes', href: '#seasonal' },
        { name: 'Track Ripeness', href: '#timeline' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div
                    className={`flex items-center justify-between px-8 py-4 rounded-full transition-all duration-500 ${isScrolled
                            ? 'glass-dark shadow-lg'
                            : 'bg-transparent'
                        }`}
                    style={{
                        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
                    }}
                >
                    {/* Logo */}
                    <motion.a
                        href="#"
                        className="text-2xl font-bold tracking-wider"
                        style={{
                            fontFamily: 'Playfair Display, serif',
                            color: isScrolled ? '#fefefe' : '#1a4d2e',
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        RABHA
                    </motion.a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link, index) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                className="relative font-medium text-sm tracking-wide transition-colors"
                                style={{ color: isScrolled ? '#fefefe' : '#1a4d2e' }}
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {link.name}
                                <motion.span
                                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-current"
                                    whileHover={{ width: '100%' }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <motion.button
                        className="hidden md:block btn-primary text-sm px-6 py-2.5"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Start Harvest
                    </motion.button>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden flex flex-col gap-1.5 p-2"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        whileTap={{ scale: 0.9 }}
                    >
                        <motion.span
                            className="w-6 h-0.5 rounded-full"
                            style={{ background: isScrolled ? '#fefefe' : '#1a4d2e' }}
                            animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 8 : 0 }}
                        />
                        <motion.span
                            className="w-6 h-0.5 rounded-full"
                            style={{ background: isScrolled ? '#fefefe' : '#1a4d2e' }}
                            animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                        />
                        <motion.span
                            className="w-6 h-0.5 rounded-full"
                            style={{ background: isScrolled ? '#fefefe' : '#1a4d2e' }}
                            animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -8 : 0 }}
                        />
                    </motion.button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden mt-4 mx-4 rounded-3xl glass-dark overflow-hidden"
                        >
                            <div className="flex flex-col p-6 gap-4">
                                {navLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        className="text-white font-medium py-2"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                                <motion.button
                                    className="btn-primary mt-4"
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Start Harvest
                                </motion.button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.nav>
    );
};

export default Navbar;
