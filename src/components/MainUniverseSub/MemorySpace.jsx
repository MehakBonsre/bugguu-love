import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Heart } from 'lucide-react'

const MemorySpace = () => {
    return (
        <section className="min-h-screen py-20 relative px-6">
            <div className="max-w-6xl mx-auto space-y-24">
                <div className="text-center space-y-4">
                    <h2 className="text-4xl md:text-6xl font-extralight text-romantic-light romantic-glow">The Memory Gallery</h2>
                    <p className="text-romantic-light/40 uppercase tracking-widest text-xs">Scenes from our soul</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="aspect-[3/4] glass rounded-3xl relative overflow-hidden group cursor-default"
                        >
                            {/* Abstract Memory Visual */}
                            <div className="absolute inset-0 bg-gradient-to-br from-romantic-dark/40 to-romantic-pink/10" />

                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.3, 0.6, 0.3]
                                }}
                                transition={{ duration: 5 + i, repeat: Infinity }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-romantic-purple/20 blur-[60px] rounded-full"
                            />

                            {/* Silhouette/Sparkle for "Memory" */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Sparkles className="text-romantic-light/10 group-hover:text-romantic-pink/30 transition-colors duration-700" size={100} strokeWidth={0.5} />
                            </div>

                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="h-px bg-white/10 w-full mb-4" />
                                <p className="text-romantic-light/60 text-sm font-light italic">
                                    {["That rainy afternoon...", "The silent eye contact", "When we first spoke", "The long distance bridge", "Your beautiful smile", "Our future together"][i - 1]}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default MemorySpace
