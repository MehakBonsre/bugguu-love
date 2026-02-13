import React from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, Heart } from 'lucide-react'

const HeroSection = ({ isMuted, setIsMuted, audioRef }) => {
    const toggleMusic = () => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.play()
            } else {
                audioRef.current.pause()
            }
            setIsMuted(!isMuted)
        }
    }

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative px-6 text-center overflow-hidden">
            {/* Floating Hearts Background */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-romantic-pink/20"
                    style={{
                        left: `${10 + (i % 4) * 25}%`,
                        top: `${20 + Math.floor(i / 4) * 60}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.3
                    }}
                >
                    <Heart size={30 + i * 5} fill="currentColor" />
                </motion.div>
            ))}

            <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut", type: "spring" }}
                className="z-10"
            >
                <motion.h1
                    className="text-6xl md:text-9xl font-extralight tracking-tighter text-romantic-light cursor-default mb-4 romantic-glow"
                    animate={{
                        textShadow: [
                            '0 0 10px rgba(255, 77, 109, 0.5), 0 0 20px rgba(255, 77, 109, 0.3)',
                            '0 0 20px rgba(255, 77, 109, 0.8), 0 0 40px rgba(255, 77, 109, 0.5)',
                            '0 0 10px rgba(255, 77, 109, 0.5), 0 0 20px rgba(255, 77, 109, 0.3)'
                        ]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                >
                    For <span className="text-romantic-pink font-normal">Bugguu</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 2 }}
                    className="text-romantic-light/60 text-lg md:text-xl font-light tracking-widest uppercase"
                >
                    From Dugguu, with infinite love…
                </motion.p>
            </motion.div>

            {/* Music Toggle */}
            <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, type: "spring" }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleMusic}
                className="fixed bottom-10 right-10 z-[100] glass p-4 rounded-full text-romantic-pink neon-border pulse-glow-animation"
            >
                {isMuted ? <VolumeX /> : <Volume2 />}
            </motion.button>

            {/* Down Arrow */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-romantic-pink/40"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-romantic-pink/0 to-romantic-pink/40 mx-auto" />
            </motion.div>
        </section>
    )
}

export default HeroSection
