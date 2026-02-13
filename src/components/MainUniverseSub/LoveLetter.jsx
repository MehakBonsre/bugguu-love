import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const LoveLetter = () => {
    return (
        <section className="min-h-screen py-24 px-6 flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-transparent to-romantic-dark/10">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 2 }}
                className="glass max-w-2xl p-12 md:p-16 rounded-[3rem] border border-white/10 relative z-10"
            >
                <div className="absolute top-[-20px] left-[-20px] text-romantic-pink/40 animate-pulse">
                    <Sparkles size={40} />
                </div>

                <div className="space-y-8 font-light leading-loose text-romantic-light/90 italic text-lg md:text-xl text-center">
                    <p>"My dearest Bugguu,"</p>
                    <p>
                        In this digital universe I've built for you, every pixel and every line of code
                        is infused with the love I carry for you in my heart. You are my home,
                        my peace, and my greatest adventure.
                    </p>
                    <p>
                        I promise to be your strength when you're weak, your laughter when you're sad,
                        and your forever when you need someone to hold onto. You make every ordinary
                        moment extraordinary just by being you.
                    </p>
                    <p>
                        "Forever yours,"<br />
                        <span className="not-italic font-normal text-romantic-pink tracking-widest uppercase text-sm">- Dugguu ❤️</span>
                    </p>
                </div>

                <div className="absolute bottom-[-20px] right-[-20px] text-romantic-pink/40 animate-pulse delay-700">
                    <Sparkles size={40} />
                </div>
            </motion.div>

            {/* Background Parallax Sparkles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -100, 0],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        delay: Math.random() * 5
                    }}
                    className="absolute text-romantic-pink/10"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                    }}
                >
                    <HeartSize size={10 + Math.random() * 20} />
                </motion.div>
            ))}
        </section>
    )
}

const HeartSize = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
)

export default LoveLetter
