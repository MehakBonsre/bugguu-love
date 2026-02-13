import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const ScrollStory = () => {
    const lines = [
        "You make ordinary moments special…",
        "You feel like home…",
        "You are my peace…",
        "Every day with you is a new favorite story.",
        "I love the way you laugh...",
        "And how you make everything better just by being there."
    ]

    return (
        <div className="py-20 flex flex-col items-center space-y-96">
            {lines.map((line, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)', rotateX: -30 }}
                    whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)', rotateX: 0 }}
                    viewport={{ margin: "-20%", once: false }}
                    transition={{ duration: 1.8, ease: "easeOut" }}
                    className="max-w-xl text-center px-6 relative"
                >
                    {/* Sparkle decorations */}
                    <motion.div
                        className="absolute -top-8 left-1/2 -translate-x-1/2 text-romantic-pink/40"
                        animate={{
                            rotate: [0, 180, 360],
                            scale: [1, 1.2, 1]
                        }}
                        transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                    >
                        <Sparkles size={20} />
                    </motion.div>

                    <motion.p
                        className="text-2xl md:text-4xl font-light text-romantic-light/80 italic leading-relaxed"
                        animate={{
                            textShadow: [
                                '0 0 5px rgba(255, 77, 109, 0.3)',
                                '0 0 15px rgba(255, 77, 109, 0.6)',
                                '0 0 5px rgba(255, 77, 109, 0.3)'
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                    >
                        {line}
                    </motion.p>

                    <motion.div
                        className="mt-8 w-1 h-20 bg-gradient-to-b from-romantic-pink/20 to-transparent mx-auto"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                    />
                </motion.div>
            ))}
        </div>
    )
}

export default ScrollStory
