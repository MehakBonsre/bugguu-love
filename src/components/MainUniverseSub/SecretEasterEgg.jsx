import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'

const SecretEasterEgg = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="fixed bottom-4 left-4 z-[100]">
            <motion.button
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className="opacity-10 hover:opacity-50 transition-opacity text-romantic-pink"
            >
                <Heart size={16} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    >
                        <div className="glass p-12 rounded-[3rem] text-center max-w-sm neon-border">
                            <Heart size={40} className="text-romantic-pink mx-auto mb-6 fill-romantic-pink" />
                            <h3 className="text-2xl font-light text-romantic-light mb-4">You found it.</h3>
                            <p className="text-romantic-light/60 font-light leading-relaxed">
                                "Forever yours, <br /> and even after that.<br /> I love you more than words can ever describe, Bugguu."
                            </p>
                            <p className="mt-8 text-romantic-pink italic">- Dugguu ❤️</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default SecretEasterEgg
