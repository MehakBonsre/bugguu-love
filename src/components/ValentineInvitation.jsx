import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, Sparkles } from 'lucide-react'

const ValentineInvitation = ({ onAccept }) => {
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
    const [showLove, setShowLove] = useState(false)
    const [particles, setParticles] = useState([])

    const handleNoHover = () => {
        const randomX = (Math.random() - 0.5) * 500
        const randomY = (Math.random() - 0.5) * 500
        setNoButtonPos({ x: randomX, y: randomY })

        // Add particle effect on dodge
        const newParticle = {
            id: Date.now(),
            x: randomX,
            y: randomY
        }
        setParticles(prev => [...prev, newParticle])
        setTimeout(() => {
            setParticles(prev => prev.filter(p => p.id !== newParticle.id))
        }, 1000)
    }

    const handleYes = () => {
        // Multiple confetti bursts
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ff8fa3', '#ffb3c1']
        })

        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 0.7 },
                colors: ['#ff4d6d', '#7209b7', '#ffb3c1']
            })
        }, 200)

        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 0.7 },
                colors: ['#ff4d6d', '#7209b7', '#ffb3c1']
            })
        }, 400)

        setShowLove(true)
        setTimeout(onAccept, 3000)
    }

    return (
        <div className="fixed inset-0 z-[1000] bg-[#0d0106] flex items-center justify-center p-6 text-center select-none overflow-hidden">
            {/* Animated Background Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.15, 0.25, 0.15],
                    x: [0, 50, 0],
                    y: [0, -30, 0]
                }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-romantic-pink/20 blur-[150px] rounded-full"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.2, 0.1],
                    x: [0, -50, 0],
                    y: [0, 30, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-romantic-purple/20 blur-[150px] rounded-full"
            />

            {/* Floating Hearts Background */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-romantic-pink/10"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -50, 0],
                        rotate: [0, 15, -15, 0],
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                        duration: 5 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.4
                    }}
                >
                    <Heart size={20 + i * 3} fill="currentColor" />
                </motion.div>
            ))}

            <AnimatePresence>
                {!showLove ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        exit={{ opacity: 0, scale: 1.2, rotateY: 20 }}
                        transition={{ duration: 0.8 }}
                        className="glass p-12 md:p-20 rounded-[3rem] border border-white/10 max-w-2xl w-full relative overflow-hidden shimmer"
                    >
                        {/* Sparkle decorations */}
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute text-romantic-pink/30"
                                style={{
                                    left: `${15 + (i % 3) * 35}%`,
                                    top: `${10 + Math.floor(i / 3) * 80}%`,
                                }}
                                animate={{
                                    scale: [0, 1, 0],
                                    rotate: [0, 180, 360],
                                    opacity: [0, 0.6, 0]
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: i * 0.5
                                }}
                            >
                                <Sparkles size={20} />
                            </motion.div>
                        ))}

                        <motion.div
                            animate={{
                                scale: [1, 1.15, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="text-romantic-pink mb-8 flex justify-center"
                        >
                            <motion.svg
                                width="80"
                                height="80"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                animate={{
                                    filter: [
                                        'drop-shadow(0 0 10px rgba(255, 77, 109, 0.5))',
                                        'drop-shadow(0 0 20px rgba(255, 77, 109, 0.8))',
                                        'drop-shadow(0 0 10px rgba(255, 77, 109, 0.5))'
                                    ]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </motion.svg>
                        </motion.div>

                        <motion.h1
                            className="text-4xl md:text-6xl font-extralight text-romantic-light mb-12 italic"
                            animate={{
                                textShadow: [
                                    '0 0 10px rgba(255, 77, 109, 0.5)',
                                    '0 0 25px rgba(255, 77, 109, 0.8)',
                                    '0 0 10px rgba(255, 77, 109, 0.5)'
                                ]
                            }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Bugguu,<br />
                            <motion.span
                                className="text-romantic-pink font-normal not-italic"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                Will you be my Valentine?
                            </motion.span>
                        </motion.h1>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative h-32">
                            <motion.button
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5, type: "spring" }}
                                whileHover={{
                                    scale: 1.15,
                                    boxShadow: '0 0 30px rgba(255, 77, 109, 0.6)'
                                }}
                                whileTap={{ scale: 0.9 }}
                                onClick={handleYes}
                                className="bg-romantic-pink text-white px-12 py-4 rounded-full font-medium tracking-widest uppercase shadow-[0_0_20px_rgba(255,77,109,0.4)] z-10 relative overflow-hidden"
                            >
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    animate={{ x: ['-100%', '200%'] }}
                                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                />
                                <span className="relative z-10">Yes! 💕</span>
                            </motion.button>

                            <motion.button
                                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                                transition={{ type: "spring", damping: 15, stiffness: 200 }}
                                onMouseEnter={handleNoHover}
                                className="glass px-12 py-4 rounded-full text-romantic-light/40 border border-white/5 cursor-default relative"
                            >
                                No
                                {/* Dodge particles */}
                                <AnimatePresence>
                                    {particles.map(particle => (
                                        <motion.div
                                            key={particle.id}
                                            initial={{ opacity: 1, scale: 0 }}
                                            animate={{ opacity: 0, scale: 2 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 1 }}
                                            className="absolute inset-0 border-2 border-romantic-pink/50 rounded-full"
                                        />
                                    ))}
                                </AnimatePresence>
                            </motion.button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="flex flex-col items-center"
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.3, 1],
                                rotate: [0, 15, -15, 0]
                            }}
                            transition={{ duration: 0.6, repeat: 4 }}
                            className="text-romantic-pink mb-8 relative"
                        >
                            <motion.svg
                                width="120"
                                height="120"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                animate={{
                                    filter: [
                                        'drop-shadow(0 0 20px rgba(255, 77, 109, 0.8))',
                                        'drop-shadow(0 0 40px rgba(255, 77, 109, 1))',
                                        'drop-shadow(0 0 20px rgba(255, 77, 109, 0.8))'
                                    ]
                                }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </motion.svg>

                            {/* Radiating hearts */}
                            {[...Array(8)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute top-1/2 left-1/2 text-romantic-pink/60"
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{
                                        opacity: [0, 1, 0],
                                        scale: [0, 1.5, 2],
                                        x: Math.cos((i * Math.PI * 2) / 8) * 100,
                                        y: Math.sin((i * Math.PI * 2) / 8) * 100,
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.2
                                    }}
                                >
                                    <Heart size={20} fill="currentColor" />
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.h2
                            className="text-5xl md:text-8xl font-extralight text-romantic-light italic romantic-glow"
                            animate={{
                                scale: [1, 1.05, 1],
                                textShadow: [
                                    '0 0 20px rgba(255, 77, 109, 0.8)',
                                    '0 0 40px rgba(255, 77, 109, 1)',
                                    '0 0 20px rgba(255, 77, 109, 0.8)'
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            Yayyy! ❤️
                        </motion.h2>

                        <motion.p
                            className="text-romantic-light/60 mt-6 tracking-[0.5em] uppercase text-sm"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            You've made me the happiest! ✨
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default ValentineInvitation
