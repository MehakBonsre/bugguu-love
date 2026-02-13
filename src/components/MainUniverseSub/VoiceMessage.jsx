import React from 'react'
import { motion } from 'framer-motion'
import { Music, Sparkles, Heart, Headphones } from 'lucide-react'

const VoiceMessage = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 py-20">
            {/* Enhanced Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.15, 0.3, 0.15],
                        rotate: [0, 180, 360]
                    }}
                    transition={{ duration: 20, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-romantic-pink/20 blur-[150px] rounded-full"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1],
                        rotate: [360, 180, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-romantic-purple/15 blur-[120px] rounded-full"
                />
            </div>

            {/* Floating Music Notes - More */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={`music-${i}`}
                    className="absolute text-romantic-pink/20"
                    style={{
                        left: `${10 + (i % 4) * 25}%`,
                        top: `${15 + Math.floor(i / 4) * 70}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 20, -20, 0],
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.4
                    }}
                >
                    <Music size={18 + i * 2} />
                </motion.div>
            ))}

            {/* Floating Hearts */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={`heart-${i}`}
                    className="absolute text-romantic-pink/15"
                    style={{
                        left: `${15 + (i % 3) * 30}%`,
                        top: `${20 + Math.floor(i / 3) * 60}%`,
                    }}
                    animate={{
                        y: [0, -25, 0],
                        rotate: [0, 15, -15, 0],
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.3, 0.15]
                    }}
                    transition={{
                        duration: 5 + i * 0.3,
                        repeat: Infinity,
                        delay: i * 0.5
                    }}
                >
                    <Heart size={20 + i * 2} fill="currentColor" />
                </motion.div>
            ))}

            <div className="z-10 w-full max-w-2xl">
                {/* Header Section - Enhanced */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-center mb-16 relative"
                >
                    {/* Decorative Line Above */}
                    <motion.div
                        className="flex items-center justify-center gap-4 mb-8"
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        <motion.div
                            className="h-[1px] w-16 bg-gradient-to-r from-transparent to-romantic-pink/50"
                            animate={{ width: [0, 64] }}
                            transition={{ delay: 0.5, duration: 1 }}
                        />
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                            <Headphones className="text-romantic-pink" size={24} />
                        </motion.div>
                        <motion.div
                            className="h-[1px] w-16 bg-gradient-to-l from-transparent to-romantic-pink/50"
                            animate={{ width: [0, 64] }}
                            transition={{ delay: 0.5, duration: 1 }}
                        />
                    </motion.div>

                    {/* Title */}
                    <motion.h2
                        className="text-5xl md:text-7xl font-extralight text-romantic-light mb-4 relative"
                        animate={{
                            textShadow: [
                                '0 0 15px rgba(255, 77, 109, 0.6)',
                                '0 0 30px rgba(255, 77, 109, 0.9)',
                                '0 0 15px rgba(255, 77, 109, 0.6)'
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <span className="italic font-light">Our</span>{' '}
                        <span className="text-romantic-pink font-normal">Song</span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className="text-romantic-light/50 text-sm tracking-[0.3em] uppercase"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        The melody of us
                    </motion.p>

                    {/* Decorative Sparkles */}
                    {[...Array(4)].map((_, i) => (
                        <motion.div
                            key={`sparkle-title-${i}`}
                            className="absolute text-romantic-pink/30"
                            style={{
                                left: `${20 + (i % 2) * 60}%`,
                                top: `${i < 2 ? '0%' : '100%'}`,
                            }}
                            animate={{
                                scale: [0, 1.5, 0],
                                rotate: [0, 180, 360],
                                opacity: [0, 0.6, 0]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.7
                            }}
                        >
                            <Sparkles size={16} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Spotify Card - Premium Design */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ duration: 1.2, delay: 0.3, type: "spring" }}
                    whileHover={{ scale: 1.03, y: -8 }}
                    className="relative group"
                >
                    {/* Outer Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-romantic-pink/30 via-romantic-purple/30 to-romantic-pink/30 rounded-[2.5rem] blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Main Card */}
                    <div className="relative glass p-6 rounded-[2.5rem] border-2 border-white/10 overflow-hidden shadow-[0_0_40px_rgba(255,77,109,0.3)] backdrop-blur-xl">
                        {/* Shimmer Effect */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                        />

                        {/* Corner Sparkles */}
                        {[...Array(4)].map((_, i) => (
                            <motion.div
                                key={`corner-${i}`}
                                className="absolute text-romantic-pink/40"
                                style={{
                                    left: i % 2 === 0 ? '1rem' : 'auto',
                                    right: i % 2 === 1 ? '1rem' : 'auto',
                                    top: i < 2 ? '1rem' : 'auto',
                                    bottom: i >= 2 ? '1rem' : 'auto',
                                }}
                                animate={{
                                    scale: [1, 1.5, 1],
                                    rotate: [0, 180, 360],
                                    opacity: [0.4, 0.8, 0.4]
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: i * 0.5
                                }}
                            >
                                <Sparkles size={14} />
                            </motion.div>
                        ))}

                        {/* Spotify Embed Container */}
                        <div className="relative z-10">
                            <iframe
                                style={{ borderRadius: '1.5rem' }}
                                src="https://open.spotify.com/embed/track/3TfU27xaU75vyXB3DpyX0s?utm_source=generator&theme=0"
                                width="100%"
                                height="152"
                                frameBorder="0"
                                allowFullScreen=""
                                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Text - Enhanced */}
                <motion.div
                    className="text-center mt-12 space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    {/* Decorative Line */}
                    <motion.div
                        className="flex items-center justify-center gap-3"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-romantic-pink/40" />
                        <Heart className="text-romantic-pink" size={16} fill="currentColor" />
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-romantic-pink/40" />
                    </motion.div>

                    {/* Message */}
                    <motion.p
                        className="text-romantic-light/60 text-sm font-light tracking-[0.4em] uppercase"
                        animate={{
                            opacity: [0.6, 1, 0.6],
                            textShadow: [
                                '0 0 5px rgba(255, 77, 109, 0.3)',
                                '0 0 15px rgba(255, 77, 109, 0.6)',
                                '0 0 5px rgba(255, 77, 109, 0.3)'
                            ]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        A gift for your soul ✨
                    </motion.p>

                    {/* Quote */}
                    <motion.p
                        className="text-romantic-light/40 text-xs italic max-w-md mx-auto leading-relaxed"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        "Music is the language of memories, and this is ours."
                    </motion.p>
                </motion.div>
            </div>
        </section>
    )
}

export default VoiceMessage
