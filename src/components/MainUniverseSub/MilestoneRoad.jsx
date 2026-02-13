import React from 'react'
import { motion } from 'framer-motion'

const MilestoneRoad = () => {
    const milestones = [
        { date: 'First Hello', label: 'When our story began', emoji: '👋' },
        { date: 'First Laugh', label: 'You made my heart smile', emoji: '😊' },
        { date: 'Infinite Talks', label: 'Hours felt like seconds', emoji: '💬' },
        { date: 'Today', label: 'Every moment with you', emoji: '❤️' },
    ]

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="z-10 text-center space-y-16 w-full max-w-3xl"
            >
                <motion.h2
                    className="text-4xl md:text-6xl font-extralight text-romantic-light italic romantic-glow"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    Our Milestone Road
                </motion.h2>

                {/* Timeline Container */}
                <div className="relative glass p-8 md:p-12 rounded-[3rem] neon-border">
                    {/* SVG Path */}
                    <svg className="w-full h-64 md:h-80" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                        {/* Animated Path */}
                        <motion.path
                            d="M 50 150 Q 200 50, 300 150 T 550 150"
                            stroke="url(#gradient)"
                            strokeWidth="3"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 3, ease: "easeInOut" }}
                        />

                        {/* Gradient Definition */}
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#ff4d6d" stopOpacity="0.3" />
                                <stop offset="50%" stopColor="#ff4d6d" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="#ff4d6d" stopOpacity="1" />
                            </linearGradient>
                        </defs>

                        {/* Milestone Dots */}
                        {[
                            { x: 50, y: 150 },
                            { x: 200, y: 100 },
                            { x: 400, y: 100 },
                            { x: 550, y: 150 },
                        ].map((pos, i) => (
                            <motion.circle
                                key={i}
                                cx={pos.x}
                                cy={pos.y}
                                r="8"
                                fill="#ff4d6d"
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ delay: i * 0.3 + 1, duration: 0.5 }}
                            >
                                <animate
                                    attributeName="r"
                                    values="8;12;8"
                                    dur="2s"
                                    repeatCount="indefinite"
                                />
                            </motion.circle>
                        ))}
                    </svg>

                    {/* Milestone Labels */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
                        {milestones.map((milestone, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.3 + 1.5, duration: 0.6 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="text-center space-y-2"
                            >
                                <motion.div
                                    className="text-4xl"
                                    animate={{
                                        rotate: [0, 10, -10, 0],
                                        scale: [1, 1.1, 1]
                                    }}
                                    transition={{
                                        delay: i * 0.3 + 2,
                                        duration: 2,
                                        repeat: Infinity,
                                        repeatDelay: 3
                                    }}
                                >
                                    {milestone.emoji}
                                </motion.div>
                                <h3 className="text-romantic-pink font-medium tracking-wide text-sm md:text-base">
                                    {milestone.date}
                                </h3>
                                <p className="text-romantic-light/60 text-xs md:text-sm font-light">
                                    {milestone.label}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                    className="text-romantic-light/40 text-sm tracking-widest uppercase"
                >
                    And many more to come... ✨
                </motion.p>
            </motion.div>

            {/* Background Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-romantic-purple/10 blur-[120px] rounded-full"
                />
            </div>
        </section>
    )
}

export default MilestoneRoad
