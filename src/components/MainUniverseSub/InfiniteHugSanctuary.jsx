import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const InfiniteHugSanctuary = () => {
    const [hugs, setHugs] = useState([])
    const [hugCount, setHugCount] = useState(0)

    const handleHugClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const newHug = {
            id: Date.now(),
            x,
            y,
        }

        setHugs(prev => [...prev, newHug])
        setHugCount(prev => prev + 1)

        setTimeout(() => {
            setHugs(prev => prev.filter(h => h.id !== newHug.id))
        }, 2000)
    }

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="z-10 text-center space-y-8 w-full max-w-2xl"
            >
                <motion.h2
                    className="text-4xl md:text-6xl font-extralight text-romantic-light italic romantic-glow"
                    animate={{
                        textShadow: [
                            '0 0 10px rgba(255, 77, 109, 0.5)',
                            '0 0 20px rgba(255, 77, 109, 0.8)',
                            '0 0 10px rgba(255, 77, 109, 0.5)'
                        ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    Infinite Hug Sanctuary
                </motion.h2>

                {/* Interactive Hug Circle */}
                <div className="relative w-full max-w-md mx-auto aspect-square">
                    <motion.div
                        onClick={handleHugClick}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass w-full h-full rounded-full flex items-center justify-center cursor-pointer relative overflow-hidden"
                        style={{
                            background: 'radial-gradient(circle, rgba(255, 77, 109, 0.1) 0%, rgba(255, 77, 109, 0.05) 100%)',
                        }}
                    >
                        {/* Ripple effect */}
                        <motion.div
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.3, 0, 0.3],
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 rounded-full border-2 border-romantic-pink"
                        />
                        <motion.div
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.3, 0, 0.3],
                            }}
                            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                            className="absolute inset-0 rounded-full border-2 border-romantic-pink"
                        />

                        {/* Center emoji */}
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, -5, 0],
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-6xl md:text-8xl z-10"
                        >
                            🤗
                        </motion.div>

                        {/* Hug particles */}
                        <AnimatePresence>
                            {hugs.map(hug => (
                                <motion.div
                                    key={hug.id}
                                    initial={{
                                        opacity: 1,
                                        scale: 0,
                                        x: hug.x,
                                        y: hug.y,
                                    }}
                                    animate={{
                                        opacity: 0,
                                        scale: 2,
                                        y: hug.y - 100,
                                    }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 2 }}
                                    className="absolute text-4xl pointer-events-none"
                                    style={{ left: -20, top: -20 }}
                                >
                                    💖
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>

                <motion.p
                    className="text-romantic-light/80 text-lg md:text-xl font-light"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Click for a squishy hug! 🤗
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 }}
                    className="glass px-6 py-3 rounded-full inline-block"
                >
                    <p className="text-romantic-pink text-sm tracking-widest">
                        💝 {hugCount} {hugCount === 1 ? 'hug' : 'hugs'} given
                    </p>
                </motion.div>
            </motion.div>

            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.2, 0.1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-romantic-pink/10 blur-[120px] rounded-full"
                />
            </div>
        </section>
    )
}

export default InfiniteHugSanctuary
