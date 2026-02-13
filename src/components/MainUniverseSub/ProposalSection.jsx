import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

const ProposalSection = () => {
    const [reveal, setReveal] = useState(false)

    const handleReveal = () => {
        setReveal(true)
        // Trigger heart confetti
        const end = Date.now() + (3 * 1000);
        const colors = ['#ff4d6d', '#ff758f', '#ff8fa3'];

        (function frame() {
            confetti({
                particleCount: 3,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors,
                shapes: ['circle', 'square']
            });
            confetti({
                particleCount: 3,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-black/40">
            <AnimatePresence mode="wait">
                {!reveal ? (
                    <motion.div
                        key="trigger"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="text-center"
                    >
                        <p className="text-romantic-light/40 mb-8 tracking-widest uppercase text-xs">A final word...</p>
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 77, 109, 0.4)' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleReveal}
                            className="glass px-12 py-5 rounded-full text-romantic-pink neon-border text-lg tracking-[0.2em] uppercase font-light"
                        >
                            For you only…
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center p-8 text-center"
                    >
                        <div className="absolute inset-0 bg-romantic-pink/5 animate-pulse" />

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 2, delay: 0.5 }}
                            className="z-10 space-y-12"
                        >
                            <h2 className="text-3xl md:text-5xl font-extralight text-romantic-light italic leading-relaxed">
                                “I don’t need a perfect world… <br />
                                I just need you in mine.”
                            </h2>

                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="text-romantic-pink"
                            >
                                <HeartBurst />
                            </motion.div>

                            <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 4 }}
                                onClick={() => setReveal(false)}
                                className="text-romantic-light/20 uppercase tracking-widest text-[10px] hover:text-romantic-pink transition-colors"
                            >
                                Return to Universe
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}

const HeartBurst = () => (
    <div className="relative inline-block">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-current drop-shadow-[0_0_15px_rgba(255, 77, 109, 0.8)]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 border-2 border-romantic-pink rounded-full"
        />
    </div>
)

export default ProposalSection
