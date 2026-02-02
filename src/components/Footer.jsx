import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const Footer = () => {
    const footerRef = useRef(null);
    const isInView = useInView(footerRef, { once: true, margin: '-50px' });
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setTimeout(() => {
                setIsSubscribed(false);
                setEmail('');
            }, 3000);
        }
    };

    const footerLinks = [
        {
            title: 'Shop',
            links: ['Orchard', 'Seasonal Boxes', 'Gift Cards', 'Subscriptions'],
        },
        {
            title: 'Company',
            links: ['About Us', 'Our Farms', 'Sustainability', 'Careers'],
        },
        {
            title: 'Support',
            links: ['Track Order', 'FAQ', 'Contact', 'Returns'],
        },
    ];

    const socialLinks = [
        { name: 'Instagram', icon: '📸' },
        { name: 'Twitter', icon: '🐦' },
        { name: 'Facebook', icon: '👍' },
    ];

    return (
        <footer
            ref={footerRef}
            className="relative overflow-hidden"
            style={{ background: 'var(--deep-green)' }}
        >
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-20">
                    <motion.div
                        className="max-w-2xl mx-auto text-center"
                        initial={{ opacity: 0, y: 40 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.span
                            className="inline-block text-5xl mb-6"
                            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            🌿
                        </motion.span>
                        <h3
                            className="text-3xl md:text-4xl font-bold text-white mb-4"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            Join the Grove
                        </h3>
                        <p className="text-white/70 mb-8 text-lg">
                            Get exclusive offers, seasonal picks, and farm-fresh updates
                            delivered to your inbox.
                        </p>

                        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="flex-1 max-w-md px-6 py-4 rounded-full text-base outline-none transition-all"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    color: 'white',
                                }}
                                whileFocus={{
                                    borderColor: 'var(--citrus-orange)',
                                    boxShadow: '0 0 0 3px rgba(255, 107, 53, 0.2)',
                                }}
                            />
                            <motion.button
                                type="submit"
                                className="btn-primary whitespace-nowrap"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                animate={isSubscribed ? { scale: [1, 1.1, 1] } : {}}
                            >
                                {isSubscribed ? '✓ Subscribed!' : 'Subscribe'}
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    {/* Brand Column */}
                    <motion.div
                        className="lg:col-span-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2
                            className="text-3xl font-bold text-white mb-4 tracking-wider"
                            style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                            RABHA
                        </h2>
                        <p className="text-white/60 mb-6 leading-relaxed">
                            Premium fruit delivery that defies gravity. From orchard to
                            doorstep, we bring nature's finest to you at terminal velocity.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={social.name}
                                    href="#"
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl transition-colors"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                    }}
                                    whileHover={{
                                        background: 'var(--citrus-orange)',
                                        scale: 1.1,
                                    }}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Link Columns */}
                    {footerLinks.map((column, columnIndex) => (
                        <motion.div
                            key={column.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 + columnIndex * 0.1 }}
                        >
                            <h4 className="text-white font-semibold mb-6 tracking-wide">
                                {column.title}
                            </h4>
                            <ul className="space-y-3">
                                {column.links.map((link) => (
                                    <li key={link}>
                                        <motion.a
                                            href="#"
                                            className="text-white/60 hover:text-white transition-colors inline-block"
                                            whileHover={{ x: 5 }}
                                        >
                                            {link}
                                        </motion.a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-white/40 text-sm">
                        © 2026 RABHA. All rights reserved. Freshness guaranteed.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="#" className="text-white/40 hover:text-white transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-white/40 hover:text-white transition-colors">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-20 right-10 text-6xl opacity-10 pointer-events-none"
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
            >
                🍊
            </motion.div>
            <motion.div
                className="absolute bottom-40 left-10 text-5xl opacity-10 pointer-events-none"
                animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 1 }}
            >
                🍋
            </motion.div>
        </footer>
    );
};

export default Footer;
