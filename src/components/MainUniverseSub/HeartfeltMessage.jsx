import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'

const HeartfeltMessage = () => {
    const text = "chikluuu ooo chikluuu ooo mera chikluuu ooo meri jaannnnnnnnnn ❤️"
    const words = text.split(" ")

    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative bg-gradient-to-b from-transparent via-romantic-dark/20 to-transparent overflow-hidden">
            {/* Floating Hearts */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-romantic-pink/15"
                    style={{
                        left: `${10 + (i % 4) * 25}%`,
                        top: `${15 + Math.floor(i / 4) * 70}%`,
                    }}
                    animate={{
                        y: [0, -40, 0],
                        rotate: [0, 20, -20, 0],
                        scale: [1, 1.4, 1],
                        opacity: [0.15, 0.35, 0.15]
                    }}
                    transition={{
                        duration: 5 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.4
                    }}
                >
                    <Heart size={25 + i * 4} fill="currentColor" />
                </motion.div>
            ))}

            {/* Floating Sparkles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={`sparkle-${i}`}
                    className="absolute text-romantic-pink/20"
                    style={{
                        left: `${15 + (i % 3) * 30}%`,
                        top: `${20 + Math.floor(i / 3) * 60}%`,
                    }}
                    animate={{
                        rotate: [0, 180, 360],
                        scale: [0.5, 1.2, 0.5],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        duration: 4 + i * 0.3,
                        repeat: Infinity,
                        delay: i * 0.5
                    }}
                >
                    <Sparkles size={18} />
                </motion.div>
            ))}

            {/* Breathing Heart Background - Enhanced */}
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.1, 0.25, 0.1],
                    rotate: [0, 180, 360]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
                <div className="w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] bg-romantic-pink/30 rounded-full blur-[120px]" />
            </motion.div>

            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.05, 0.15, 0.05],
                    rotate: [360, 180, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
                <div className="w-[70vw] h-[70vw] max-w-[500px] max-h-[500px] bg-romantic-purple/20 rounded-full blur-[100px]" />
            </motion.div>

            <div className="z-10 text-center max-w-4xl">
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                    {words.map((word, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.3, y: 30, rotateX: -45 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8, type: "spring", bounce: 0.4 }}
                            whileHover={{
                                scale: 1.2,
                                textShadow: '0 0 20px rgba(255, 77, 109, 0.8)',
                                transition: { duration: 0.2 }
                            }}
                            className={`text-3xl md:text-6xl font-light italic text-romantic-light ${word === '❤️' ? 'text-romantic-pink not-italic' : ''} romantic-glow cursor-default`}
                        >
                            {word}
                        </motion.span>
                    ))}
                </div>

                {/* Heartbeat pulse synced visual - Enhanced */}
                <motion.div
                    className="mt-12 flex items-center justify-center space-x-1 h-8"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: words.length * 0.1 + 0.5 }}
                >
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                height: [4, 28, 4],
                                opacity: [0.3, 1, 0.3],
                                boxShadow: [
                                    '0 0 0px rgba(255, 77, 109, 0)',
                                    '0 0 10px rgba(255, 77, 109, 0.8)',
                                    '0 0 0px rgba(255, 77, 109, 0)'
                                ]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.05,
                                ease: "easeInOut"
                            }}
                            className="w-1 bg-romantic-pink rounded-full"
                        />
                    ))}
                </motion.div>
            </div>
        </section>
    )
}

export default HeartfeltMessage
