import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const products = [
    {
        id: 1,
        name: 'Valencia Oranges',
        price: 12.99,
        origin: 'California, USA',
        emoji: '🍊',
        depth: 0,
        color: '#ff9500',
    },
    {
        id: 2,
        name: 'Fuji Apples',
        price: 9.99,
        origin: 'Washington, USA',
        emoji: '🍎',
        depth: 20,
        color: '#ff3b30',
    },
    {
        id: 3,
        name: 'Black Grapes',
        price: 15.99,
        origin: 'Napa Valley, USA',
        emoji: '🍇',
        depth: -10,
        color: '#5856d6',
    },
    {
        id: 4,
        name: 'Meyer Lemons',
        price: 8.99,
        origin: 'Sicily, Italy',
        emoji: '🍋',
        depth: 15,
        color: '#ffcc00',
    },
    {
        id: 5,
        name: 'Golden Kiwis',
        price: 11.99,
        origin: 'New Zealand',
        emoji: '🥝',
        depth: -5,
        color: '#8ac926',
    },
    {
        id: 6,
        name: 'White Peaches',
        price: 14.99,
        origin: 'Georgia, USA',
        emoji: '🍑',
        depth: 10,
        color: '#ffb3ba',
    },
];

const ProductCard = ({ product, index }) => {
    const [isAdded, setIsAdded] = useState(false);
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: '-100px' });

    const handleQuickAdd = () => {
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 600);
    };

    return (
        <motion.div
            ref={cardRef}
            className="fruit-card group cursor-pointer"
            style={{
                transform: `translateZ(${product.depth}px)`,
            }}
            initial={{ opacity: 0, y: 60, rotateX: 15 }}
            animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
            transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
            }}
            whileHover={{
                y: -12,
                transition: { duration: 0.3 },
            }}
        >
            {/* Product Image Area */}
            <div
                className="relative h-56 flex items-center justify-center overflow-hidden"
                style={{
                    background: `linear-gradient(135deg, ${product.color}15 0%, ${product.color}30 100%)`,
                }}
            >
                <motion.span
                    className="text-8xl select-none"
                    style={{
                        filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))',
                    }}
                    animate={{
                        y: [0, -10, 0],
                    }}
                    transition={{
                        duration: 3 + index * 0.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                    }}
                >
                    {product.emoji}
                </motion.span>

                {/* Floating particles */}
                <motion.div
                    className="absolute w-3 h-3 rounded-full opacity-50"
                    style={{ background: product.color, top: '20%', left: '15%' }}
                    animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                    className="absolute w-2 h-2 rounded-full opacity-40"
                    style={{ background: product.color, bottom: '30%', right: '20%' }}
                    animate={{ y: [0, 15, 0], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                />
            </div>

            {/* Product Info */}
            <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                    <div>
                        <h3
                            className="text-xl font-bold mb-1"
                            style={{
                                fontFamily: 'Playfair Display, serif',
                                color: 'var(--deep-green)',
                            }}
                        >
                            {product.name}
                        </h3>
                        <p
                            className="text-sm flex items-center gap-1"
                            style={{ color: 'var(--light-green)' }}
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                            </svg>
                            {product.origin}
                        </p>
                    </div>
                    <span
                        className="text-2xl font-bold"
                        style={{ color: 'var(--citrus-orange)' }}
                    >
                        ${product.price}
                    </span>
                </div>

                <motion.button
                    onClick={handleQuickAdd}
                    className="w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition-all relative overflow-hidden"
                    style={{
                        background: isAdded
                            ? 'var(--deep-green)'
                            : 'linear-gradient(135deg, var(--deep-green) 0%, var(--light-green) 100%)',
                        color: 'white',
                    }}
                    animate={isAdded ? { scale: [1, 1.05, 1] } : {}}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <motion.span
                        animate={{ opacity: isAdded ? 0 : 1 }}
                        className="flex items-center justify-center gap-2"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Quick Add
                    </motion.span>
                    <motion.span
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isAdded ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                    >
                        ✓ Added!
                    </motion.span>
                </motion.button>
            </div>
        </motion.div>
    );
};

const ProductGrid = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-200px' });

    return (
        <section
            id="orchard"
            ref={sectionRef}
            className="py-24 md:py-32 relative overflow-hidden"
            style={{ background: 'var(--cream)' }}
        >
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    className="absolute w-[400px] h-[400px] rounded-full opacity-10"
                    style={{
                        background: 'var(--citrus-orange)',
                        top: '-10%',
                        left: '-5%',
                        filter: 'blur(80px)',
                    }}
                />
                <motion.div
                    className="absolute w-[300px] h-[300px] rounded-full opacity-10"
                    style={{
                        background: 'var(--deep-green)',
                        bottom: '-5%',
                        right: '-5%',
                        filter: 'blur(60px)',
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span
                        className="inline-block text-sm font-medium tracking-[0.3em] uppercase mb-4 px-4 py-2 rounded-full"
                        style={{
                            background: 'rgba(26, 77, 46, 0.1)',
                            color: 'var(--deep-green)',
                        }}
                    >
                        The Orchard
                    </motion.span>
                    <h2
                        className="text-4xl md:text-6xl font-bold mb-6"
                        style={{
                            fontFamily: 'Playfair Display, serif',
                            color: 'var(--deep-green)',
                        }}
                    >
                        The <span className="gradient-text">Anti-Gravity</span> Selection
                    </h2>
                    <p
                        className="text-lg max-w-2xl mx-auto"
                        style={{ color: 'var(--light-green)' }}
                    >
                        Handpicked produce that defies ordinary delivery. Each fruit floats
                        from our orchard straight to your doorstep.
                    </p>
                </motion.div>

                {/* Product Grid */}
                <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    style={{ perspective: '1000px' }}
                >
                    {products.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>

                {/* View All Button */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <motion.button
                        className="btn-secondary px-10 py-4"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Full Orchard →
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default ProductGrid;
