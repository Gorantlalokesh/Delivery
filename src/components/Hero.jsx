import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const floatingFruits = [
        { emoji: '🍊', delay: 0, x: '10%', y: '20%', size: 60 },
        { emoji: '🍋', delay: 0.2, x: '85%', y: '15%', size: 50 },
        { emoji: '🍇', delay: 0.4, x: '75%', y: '70%', size: 55 },
        { emoji: '🍎', delay: 0.6, x: '15%', y: '65%', size: 45 },
        { emoji: '🥝', delay: 0.8, x: '90%', y: '45%', size: 40 },
        { emoji: '🍑', delay: 1, x: '5%', y: '45%', size: 48 },
    ];

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, #faf8f5 0%, #e8f5e9 50%, #faf8f5 100%)',
            }}
        >
            {/* Background Gradient Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute w-[600px] h-[600px] rounded-full opacity-30"
                    style={{
                        background: 'radial-gradient(circle, rgba(255,107,53,0.4) 0%, transparent 70%)',
                        top: '10%',
                        right: '-10%',
                        y,
                    }}
                />
                <motion.div
                    className="absolute w-[500px] h-[500px] rounded-full opacity-25"
                    style={{
                        background: 'radial-gradient(circle, rgba(74,124,89,0.5) 0%, transparent 70%)',
                        bottom: '20%',
                        left: '-5%',
                        y: useTransform(scrollYProgress, [0, 1], [0, 150]),
                    }}
                />
            </div>

            {/* Floating Fruits */}
            {floatingFruits.map((fruit, index) => (
                <motion.div
                    key={index}
                    className="absolute pointer-events-none select-none"
                    style={{
                        left: fruit.x,
                        top: fruit.y,
                        fontSize: fruit.size,
                        filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.15))',
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: fruit.delay + 0.5,
                        duration: 0.6,
                        ease: 'backOut',
                    }}
                >
                    <motion.span
                        className="block"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                            duration: 4 + index,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    >
                        {fruit.emoji}
                    </motion.span>
                </motion.div>
            ))}

            {/* Main Content */}
            <motion.div
                className="relative z-10 max-w-5xl mx-auto px-6 text-center"
                style={{ opacity }}
            >
                <motion.p
                    className="text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-6"
                    style={{ color: 'var(--light-green)' }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Premium Fruit Delivery
                </motion.p>

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8"
                    style={{
                        fontFamily: 'Playfair Display, serif',
                        color: 'var(--deep-green)',
                    }}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Nature, Delivered at{' '}
                    <span className="gradient-text">Terminal Velocity</span>
                </motion.h1>

                <motion.p
                    className="text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
                    style={{ color: 'var(--light-green)' }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                >
                    Experience the freshest orchard picks, delivered from tree to table
                    in record time. Zero gravity delays, maximum flavor.
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                >
                    <motion.button
                        className="btn-primary text-lg px-10 py-4"
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Start Your Harvest
                    </motion.button>
                    <motion.button
                        className="btn-secondary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Explore Orchard
                    </motion.button>
                </motion.div>

                {/* Fruit Basket Image */}
                <motion.div
                    className="mt-16 relative"
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 1 }}
                >
                    <motion.div
                        className="relative mx-auto w-80 h-80 md:w-96 md:h-96"
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        {/* 3D Basket Representation */}
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: 'linear-gradient(135deg, rgba(255,107,53,0.2) 0%, rgba(74,124,89,0.2) 100%)',
                                boxShadow: '0 40px 80px rgba(26,77,46,0.2)',
                            }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[150px] md:text-[180px]">🧺</span>
                        </div>
                        {/* Fruits in basket */}
                        <motion.span
                            className="absolute text-6xl"
                            style={{ top: '15%', left: '25%' }}
                            animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
                        >
                            🍊
                        </motion.span>
                        <motion.span
                            className="absolute text-5xl"
                            style={{ top: '10%', right: '25%' }}
                            animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                            transition={{ duration: 3.5, repeat: Infinity, delay: 0.4 }}
                        >
                            🍎
                        </motion.span>
                        <motion.span
                            className="absolute text-4xl"
                            style={{ top: '25%', right: '15%' }}
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 2.5, repeat: Infinity, delay: 0.6 }}
                        >
                            🍇
                        </motion.span>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <motion.div
                    className="w-6 h-10 border-2 rounded-full flex justify-center pt-2"
                    style={{ borderColor: 'var(--light-green)' }}
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <motion.div
                        className="w-1.5 h-3 rounded-full"
                        style={{ background: 'var(--citrus-orange)' }}
                        animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
