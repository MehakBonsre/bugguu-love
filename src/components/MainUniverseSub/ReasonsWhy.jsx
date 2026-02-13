import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, Star } from 'lucide-react'

const ReasonsWhy = () => {
    const reasons = [
        "The way your eyes sparkle when you laugh.",
        "Your kindness towards everyone you meet.",
        "The peace I feel just being near you.",
        "How you make even the coldest days feel warm.",
        "The way you believe in me more than I believe in myself.",
        "Your beautiful soul that shines through everything.",
        "How lucky I am to be the one who loves you.",
        "Simply because you are YOU, and you are perfect."
    ]

    return (
        <section className="min-h-screen py-24 relative px-6 overflow-hidden">
            {/* Parallax Background Elements - Enhanced */}
            <motion.div
                animate={{
                    y: [0, -30, 0],
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 right-[10%] opacity-20"
            >
                <Heart size={120} className="text-romantic-pink" fill="currentColor" />
            </motion.div>

            <motion.div
                animate={{
                    y: [0, 30, 0],
                    rotate: [0, -10, 10, 0],
                    scale: [1, 1.15, 1]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 left-[10%] opacity-15"
            >
                <Heart size={100} className="text-romantic-purple" fill="currentColor" />
            </motion.div>

            {/* Floating Stars */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-romantic-pink/20"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -25, 0],
                        rotate: [0, 180, 360],
                        scale: [0.8, 1.3, 0.8],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        duration: 5 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.3
                    }}
                >
                    <Star size={15 + i * 2} />
                </motion.div>
            ))}

            <div className="max-w-4xl mx-auto z-10 relative">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="text-4xl md:text-6xl font-extralight text-romantic-light mb-6 italic relative"
                    >
                        <motion.span
                            animate={{
                                textShadow: [
                                    '0 0 10px rgba(255, 77, 109, 0.5)',
                                    '0 0 25px rgba(255, 77, 109, 0.8)',
                                    '0 0 10px rgba(255, 77, 109, 0.5)'
                                ]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Reasons why I love you...
                        </motion.span>
                    </motion.h2>
                    <motion.div
                        className="h-1 w-20 bg-romantic-pink mx-auto rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        transition={{ delay: 0.5, duration: 1 }}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {reasons.map((reason, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50, rotateY: i % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8, type: "spring" }}
                            whileHover={{
                                scale: 1.05,
                                y: -5,
                                boxShadow: '0 10px 30px rgba(255, 77, 109, 0.3)'
                            }}
                            className="glass p-8 rounded-3xl group hover:bg-romantic-pink/10 transition-all duration-500 border border-white/5 hover:border-romantic-pink/30 relative overflow-hidden shimmer cursor-default"
                        >
                            {/* Sparkle on hover */}
                            <motion.div
                                className="absolute top-2 right-2 text-romantic-pink/0 group-hover:text-romantic-pink/60"
                                animate={{
                                    rotate: [0, 180, 360]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <Sparkles size={16} />
                            </motion.div>

                            <div className="flex items-start space-x-4">
                                <motion.div
                                    whileHover={{ rotate: 360, scale: 1.3 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <Sparkles className="text-romantic-pink mt-1" size={20} />
                                </motion.div>
                                <motion.p
                                    className="text-romantic-light/80 text-lg font-light leading-relaxed group-hover:text-romantic-light transition-colors"
                                    animate={{
                                        textShadow: [
                                            '0 0 0px rgba(255, 77, 109, 0)',
                                            '0 0 5px rgba(255, 77, 109, 0.3)',
                                            '0 0 0px rgba(255, 77, 109, 0)'
                                        ]
                                    }}
                                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                                >
                                    {reason}
                                </motion.p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-20 text-center relative"
                >
                    {/* Floating infinity symbol */}
                    <motion.div
                        className="inline-block"
                        animate={{
                            y: [0, -10, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <p className="text-romantic-light/40 italic uppercase tracking-[0.4em] text-xs">
                            ...and infinite more. ∞
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default ReasonsWhy
