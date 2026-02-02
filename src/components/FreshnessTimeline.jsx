import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const timelineSteps = [
    {
        id: 1,
        title: 'Tree',
        description: 'Hand-selected from our partner orchards at peak ripeness',
        icon: '🌳',
        time: 'Day 0',
    },
    {
        id: 2,
        title: 'Harvest',
        description: 'Carefully picked by expert farmers using sustainable methods',
        icon: '👨‍🌾',
        time: 'Day 1',
    },
    {
        id: 3,
        title: 'Sort & Pack',
        description: 'Quality inspection and eco-friendly packaging at our hub',
        icon: '📦',
        time: 'Day 1',
    },
    {
        id: 4,
        title: 'Swift Ship',
        description: 'Temperature-controlled express delivery begins',
        icon: '🚀',
        time: 'Day 2',
    },
    {
        id: 5,
        title: 'Table',
        description: 'Fresh produce arrives at your doorstep, ready to enjoy',
        icon: '🍽️',
        time: 'Day 2-3',
    },
];

const TimelineStep = ({ step, index, isLast }) => {
    const stepRef = useRef(null);
    const isInView = useInView(stepRef, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={stepRef}
            className="relative flex gap-6 md:gap-10"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 }}
        >
            {/* Timeline Line & Dot */}
            <div className="flex flex-col items-center">
                {/* Dot */}
                <motion.div
                    className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                    style={{
                        background: 'linear-gradient(135deg, var(--deep-green) 0%, var(--light-green) 100%)',
                        boxShadow: '0 8px 30px rgba(26, 77, 46, 0.3)',
                    }}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.15 + 0.2, type: 'spring' }}
                >
                    <span>{step.icon}</span>
                </motion.div>

                {/* Connecting Line */}
                {!isLast && (
                    <motion.div
                        className="w-1 flex-1 min-h-[80px] rounded-full"
                        style={{ background: 'var(--light-green)', opacity: 0.3 }}
                        initial={{ scaleY: 0, originY: 0 }}
                        animate={isInView ? { scaleY: 1 } : {}}
                        transition={{ duration: 0.8, delay: index * 0.15 + 0.4 }}
                    />
                )}
            </div>

            {/* Content */}
            <div className="pb-12 flex-1">
                <motion.div
                    className="p-6 rounded-2xl transition-all hover:shadow-lg"
                    style={{
                        background: 'white',
                        boxShadow: '0 4px 20px rgba(26, 77, 46, 0.08)',
                    }}
                    whileHover={{ y: -5, scale: 1.02 }}
                >
                    <div className="flex items-center gap-3 mb-2">
                        <span
                            className="text-sm font-semibold px-3 py-1 rounded-full"
                            style={{
                                background: 'rgba(255, 107, 53, 0.1)',
                                color: 'var(--citrus-orange)',
                            }}
                        >
                            {step.time}
                        </span>
                    </div>
                    <h3
                        className="text-2xl font-bold mb-2"
                        style={{
                            fontFamily: 'Playfair Display, serif',
                            color: 'var(--deep-green)',
                        }}
                    >
                        {step.title}
                    </h3>
                    <p style={{ color: 'var(--light-green)' }}>{step.description}</p>
                </motion.div>
            </div>
        </motion.div>
    );
};

const FreshnessTimeline = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    return (
        <section
            id="timeline"
            ref={sectionRef}
            className="py-24 md:py-32 relative overflow-hidden"
            style={{
                background: 'linear-gradient(180deg, var(--cream) 0%, #e8f5e9 50%, var(--cream) 100%)',
            }}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute w-[500px] h-[500px] rounded-full opacity-20"
                    style={{
                        background: 'radial-gradient(circle, var(--light-green) 0%, transparent 70%)',
                        top: '20%',
                        right: '-10%',
                    }}
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
                    transition={{ duration: 20, repeat: Infinity }}
                />
            </div>

            <div className="max-w-4xl mx-auto px-6 relative">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-20"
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
                        Track Ripeness
                    </motion.span>
                    <h2
                        className="text-4xl md:text-6xl font-bold mb-6"
                        style={{
                            fontFamily: 'Playfair Display, serif',
                            color: 'var(--deep-green)',
                        }}
                    >
                        From <span className="gradient-text">Tree</span> to Table
                    </h2>
                    <p
                        className="text-lg max-w-2xl mx-auto"
                        style={{ color: 'var(--light-green)' }}
                    >
                        Follow the journey of your fruit. Every step is tracked, ensuring
                        maximum freshness when it reaches your home.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {timelineSteps.map((step, index) => (
                        <TimelineStep
                            key={step.id}
                            step={step}
                            index={index}
                            isLast={index === timelineSteps.length - 1}
                        />
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1, duration: 0.6 }}
                >
                    <p
                        className="text-lg mb-6"
                        style={{ color: 'var(--deep-green)' }}
                    >
                        Ready to experience farm-fresh delivery?
                    </p>
                    <motion.button
                        className="btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Track Your Order
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default FreshnessTimeline;
