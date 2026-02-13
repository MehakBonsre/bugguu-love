import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Lock, Unlock, Infinity as InfinityIcon, Sparkles } from 'lucide-react'

const LockScreen = ({ onUnlock }) => {
    const [passcode, setPasscode] = useState([])
    const [error, setError] = useState(false)
    const [isUnlocking, setIsUnlocking] = useState(false)
    const CORRECT_PASSCODE = [3, 1, 0, 1, 2, 5]

    // Simple Web Audio API for a soft romantic ping
    const audioCtx = useRef(null)
    const playClick = () => {
        if (!audioCtx.current) audioCtx.current = new (window.AudioContext || window.webkitAudioContext)()
        const osc = audioCtx.current.createOscillator()
        const gain = audioCtx.current.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(440, audioCtx.current.currentTime)
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.current.currentTime + 0.1)
        gain.gain.setValueAtTime(0.1, audioCtx.current.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.current.currentTime + 0.2)
        osc.connect(gain)
        gain.connect(audioCtx.current.destination)
        osc.start()
        osc.stop(audioCtx.current.currentTime + 0.2)
    }

    const handleKeyClick = (num) => {
        if (isUnlocking) return
        const newPasscode = [...passcode, num]
        setPasscode(newPasscode)

        if (newPasscode.length === CORRECT_PASSCODE.length) {
            if (JSON.stringify(newPasscode) === JSON.stringify(CORRECT_PASSCODE)) {
                setIsUnlocking(true)
                setTimeout(() => onUnlock(), 1500)
            } else {
                setError(true)
                setTimeout(() => {
                    setPasscode([])
                    setError(false)
                }, 1000)
            }
        }
    }

    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0106] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 2, filter: 'blur(20px)' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
        >
            {/* Background Glow - Enhanced */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.3, 0.6, 0.3],
                        rotate: [0, 90, 180, 270, 360]
                    }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-romantic-pink/20 blur-[150px] rounded-full"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                        rotate: [360, 270, 180, 90, 0]
                    }}
                    transition={{ duration: 12, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-romantic-purple/15 blur-[120px] rounded-full"
                />
            </div>

            {/* Floating Sparkles */}
            {[...Array(10)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-romantic-pink/20"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 180, 360],
                        scale: [0.5, 1, 0.5],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.3
                    }}
                >
                    <Sparkles size={15 + i * 2} />
                </motion.div>
            ))}

            {/* Infinity Symbol - Enhanced */}
            <motion.div
                animate={{
                    y: [0, -15, 0],
                    filter: [
                        "drop-shadow(0 0 15px rgba(255, 77, 109, 0.6))",
                        "drop-shadow(0 0 30px rgba(255, 77, 109, 1))",
                        "drop-shadow(0 0 15px rgba(255, 77, 109, 0.6))"
                    ]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mb-8 z-10"
            >
                <InfinityIcon size={48} className="text-romantic-pink" strokeWidth={1} />
            </motion.div>

            {/* Lock Panel - Enhanced */}
            <motion.div
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                className={`glass p-8 rounded-[2rem] flex flex-col items-center space-y-8 neon-border transition-all duration-300 shimmer ${error ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'border-romantic-pink/20 shadow-[0_0_30px_rgba(255,77,109,0.2)]'
                    }`}
            >
                {/* Sparkle decorations on panel */}
                {[...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-romantic-pink/20"
                        style={{
                            left: `${10 + (i % 2) * 80}%`,
                            top: `${10 + Math.floor(i / 2) * 80}%`,
                        }}
                        animate={{
                            scale: [0, 1, 0],
                            rotate: [0, 180, 360],
                            opacity: [0, 0.4, 0]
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

                <div className="flex flex-col items-center space-y-2">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isUnlocking ? 'unlocked' : 'locked'}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            transition={{ type: "spring", duration: 0.6 }}
                            className="text-romantic-pink mb-4"
                        >
                            <motion.div
                                animate={{
                                    filter: [
                                        'drop-shadow(0 0 10px rgba(255, 77, 109, 0.5))',
                                        'drop-shadow(0 0 20px rgba(255, 77, 109, 0.8))',
                                        'drop-shadow(0 0 10px rgba(255, 77, 109, 0.5))'
                                    ]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                {isUnlocking ? <Unlock size={32} /> : <Lock size={32} />}
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                    <motion.h2
                        className="text-romantic-light font-light tracking-widest uppercase text-xs"
                        animate={{
                            opacity: [0.7, 1, 0.7]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        A Universe for Bugguu
                    </motion.h2>
                </div>

                {/* Passcode Indicators - Enhanced */}
                <div className="flex space-x-4">
                    {[...Array(CORRECT_PASSCODE.length)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={
                                passcode.length > i
                                    ? {
                                        scale: 1.2,
                                        backgroundColor: '#ff4d6d',
                                        boxShadow: '0 0 15px rgba(255, 77, 109, 0.6)'
                                    }
                                    : {
                                        scale: 1,
                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                        boxShadow: '0 0 0px rgba(255, 77, 109, 0)'
                                    }
                            }
                            className="w-3 h-3 rounded-full"
                        />
                    ))}
                </div>

                {/* Keypad - Enhanced */}
                <div className="grid grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                        <motion.button
                            key={num}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: num * 0.05, type: "spring" }}
                            whileTap={{ scale: 0.85 }}
                            whileHover={{
                                backgroundColor: 'rgba(255, 77, 109, 0.2)',
                                boxShadow: '0 0 20px rgba(255, 77, 109, 0.3)'
                            }}
                            onClick={() => handleKeyClick(num)}
                            className={`w-16 h-16 rounded-full glass flex items-center justify-center text-xl font-light text-romantic-light border border-white/5 transition-all ${num === 0 ? 'col-start-2' : ''
                                }`}
                        >
                            {num}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Unlock Burst Overlay - Enhanced */}
            <AnimatePresence>
                {isUnlocking && (
                    <>
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 20 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5, ease: "circIn" }}
                            className="fixed inset-0 bg-white z-[60] mix-blend-screen pointer-events-none rounded-full"
                        />
                        {/* Radiating hearts on unlock */}
                        {[...Array(12)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="fixed top-1/2 left-1/2 text-romantic-pink z-[61]"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0, 2, 3],
                                    x: Math.cos((i * Math.PI * 2) / 12) * 300,
                                    y: Math.sin((i * Math.PI * 2) / 12) * 300,
                                }}
                                transition={{ duration: 1.5, delay: i * 0.05 }}
                            >
                                <Heart size={30} fill="currentColor" />
                            </motion.div>
                        ))}
                    </>
                )}
            </AnimatePresence>

            <motion.div
                className="mt-12 text-romantic-light/40 text-[10px] tracking-widest uppercase z-10"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
            >
                Enter the magic code
            </motion.div>
        </motion.div>
    )
}

export default LockScreen
