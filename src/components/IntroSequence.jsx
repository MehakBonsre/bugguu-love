import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const IntroSequence = ({ onComplete }) => {
    const [index, setIndex] = useState(0)
    const messages = [
        "Some stories are not written…",
        "They are felt.",
        "This one is ours.",
        "From Dugguu… to Bugguu ❤️"
    ]

    useEffect(() => {
        if (index < messages.length) {
            const timer = setTimeout(() => {
                setIndex(index + 1)
            }, 3000)
            return () => clearTimeout(timer)
        } else {
            const timer = setTimeout(() => {
                onComplete()
            }, 1000)
            return () => clearTimeout(timer)
        }
    }, [index])

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0106]">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute top-1/4 left-1/4 w-[30%] h-[30%] bg-romantic-pink blur-[120px] rounded-full"
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="text-center px-6 z-10"
                >
                    {index < messages.length ? (
                        <h1 className="text-2xl md:text-4xl font-light text-romantic-light italic tracking-widest romantic-glow">
                            {messages[index]}
                        </h1>
                    ) : null}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}

export default IntroSequence
