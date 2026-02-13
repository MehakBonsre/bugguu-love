import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Gift, Sparkles } from 'lucide-react'

const SpecialSurprise = () => {
    const [isOpen, setIsOpen] = useState(false)

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true)

            // Confetti burst
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff4d6d', '#ff8fa3', '#ffb3c1', '#7209b7']
            })

            setTimeout(() => {
                confetti({
                    particleCount: 50,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#ff4d6d', '#ff8fa3', '#ffb3c1']
                })
            }, 200)

            setTimeout(() => {
                confetti({
                    particleCount: 50,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#ff4d6d', '#ff8fa3', '#ffb3c1']
                })
            }, 400)
        }
    }

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="z-10 text-center space-y-12 w-full max-w-xl"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    <motion.h2
                        className="text-4xl md:text-6xl font-extralight text-romantic-light italic romantic-glow inline-flex items-center gap-4"
                        animate={{
                            textShadow: [
                                '0 0 10px rgba(255, 77, 109, 0.5)',
                                '0 0 25px rgba(255, 77, 109, 0.8)',
                                '0 0 10px rgba(255, 77, 109, 0.5)'
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        A Special Surprise for You...
                        <motion.span
                            animate={{ rotate: [0, 15, -15, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            ✨
                        </motion.span>
                    </motion.h2>
                </motion.div>

                {/* Gift Box */}
                <div className="relative w-64 h-64 mx-auto">
                    <AnimatePresence mode="wait">
                        {!isOpen ? (
                            <motion.div
                                key="closed"
                                initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
                                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                                exit={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                                transition={{ duration: 0.8 }}
                                onClick={handleOpen}
                                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                                whileTap={{ scale: 0.9 }}
                                className="cursor-pointer w-full h-full"
                            >
                                {/* Gift Box SVG */}
                                <div className="glass w-full h-full rounded-[2rem] neon-border flex items-center justify-center relative overflow-hidden">
                                    <motion.div
                                        animate={{
                                            y: [0, -10, 0],
                                            rotate: [0, 5, -5, 0]
                                        }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                    >
                                        <Gift size={80} className="text-romantic-pink" strokeWidth={1.5} />
                                    </motion.div>

                                    {/* Sparkles */}
                                    {[...Array(6)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute text-romantic-pink/60"
                                            style={{
                                                left: `${20 + (i % 3) * 30}%`,
                                                top: `${20 + Math.floor(i / 3) * 60}%`,
                                            }}
                                            animate={{
                                                scale: [0, 1, 0],
                                                rotate: [0, 180, 360],
                                                opacity: [0, 1, 0]
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.3
                                            }}
                                        >
                                            <Sparkles size={16} />
                                        </motion.div>
                                    ))}

                                    {/* Glow effect */}
                                    <motion.div
                                        className="absolute inset-0 bg-romantic-pink/10 rounded-[2rem]"
                                        animate={{ opacity: [0.1, 0.3, 0.1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                </div>

                                <p className="text-romantic-light/80 text-lg mt-6 tracking-wide">
                                    CLICK TO OPEN
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="open"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="w-full h-full flex flex-col items-center justify-center"
                            >
                                <motion.div
                                    initial={{ y: 50, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.8 }}
                                    className="glass p-8 rounded-[2rem] neon-border text-center space-y-4"
                                >
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            rotate: [0, 10, -10, 0]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="text-6xl"
                                    >
                                        💝
                                    </motion.div>
                                    <h3 className="text-2xl md:text-3xl font-light text-romantic-pink italic">
                                        You are my<br />greatest gift!
                                    </h3>
                                    <p className="text-romantic-light/60 text-sm tracking-widest">
                                        Every moment with you is a treasure ✨
                                    </p>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.25, 0.15],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-romantic-purple/20 blur-[150px] rounded-full"
                />
            </div>
        </section>
    )
}

export default SpecialSurprise
