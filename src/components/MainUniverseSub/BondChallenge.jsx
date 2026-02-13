import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart, Sparkles } from 'lucide-react'

const BondChallenge = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    const [isComplete, setIsComplete] = useState(false)

    const questions = [
        {
            question: "What is Dugguu's favorite thing about Bugguu? 💕",
            options: [
                "Your Smile",
                "Your Kindness",
                "Everything!",
                "Your Silly Joking"
            ],
            correct: 2 // "Everything!"
        },
        {
            question: "What makes our bond special? ✨",
            options: [
                "We understand each other",
                "We make each other laugh",
                "We're always there for each other",
                "All of the above!"
            ],
            correct: 3
        },
        {
            question: "What does Dugguu promise Bugguu? 💖",
            options: [
                "To always make you smile",
                "To cherish every moment",
                "To love you infinitely",
                "All of these and more!"
            ],
            correct: 3
        }
    ]

    const handleAnswer = (index) => {
        setSelectedAnswer(index)

        setTimeout(() => {
            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion(currentQuestion + 1)
                setSelectedAnswer(null)
            } else {
                setIsComplete(true)
                // Celebration confetti
                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: { y: 0.6 },
                    colors: ['#ff4d6d', '#ff8fa3', '#ffb3c1', '#7209b7']
                })
            }
        }, 1000)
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
                    Bond Challenge
                </motion.h2>

                <AnimatePresence mode="wait">
                    {!isComplete ? (
                        <motion.div
                            key={currentQuestion}
                            initial={{ opacity: 0, x: 100, rotateY: -90 }}
                            animate={{ opacity: 1, x: 0, rotateY: 0 }}
                            exit={{ opacity: 0, x: -100, rotateY: 90 }}
                            transition={{ duration: 0.6 }}
                            className="glass p-8 md:p-12 rounded-[3rem] neon-border space-y-8"
                        >
                            {/* Progress Indicator */}
                            <div className="flex items-center justify-center gap-3">
                                <motion.div
                                    className="h-1 bg-romantic-pink/20 rounded-full overflow-hidden flex-1 max-w-xs"
                                >
                                    <motion.div
                                        className="h-full bg-romantic-pink rounded-full"
                                        initial={{ width: 0 }}
                                        animate={{
                                            width: `${((currentQuestion + 1) / questions.length) * 100}%`
                                        }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </motion.div>
                                <span className="text-romantic-pink text-sm font-medium">
                                    Bond Challenge {currentQuestion + 1}/{questions.length}
                                </span>
                            </div>

                            {/* Question */}
                            <motion.h3
                                className="text-xl md:text-2xl font-light text-romantic-light"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                {questions[currentQuestion].question}
                            </motion.h3>

                            {/* Options */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {questions[currentQuestion].options.map((option, index) => (
                                    <motion.button
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.3 + index * 0.1 }}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleAnswer(index)}
                                        disabled={selectedAnswer !== null}
                                        className={`glass px-6 py-4 rounded-2xl text-romantic-light font-light transition-all duration-300 ${selectedAnswer === index
                                                ? index === questions[currentQuestion].correct
                                                    ? 'bg-romantic-pink/30 border-romantic-pink shadow-[0_0_20px_rgba(255,77,109,0.4)]'
                                                    : 'bg-red-500/20 border-red-500/50'
                                                : 'border-white/10 hover:border-romantic-pink/50'
                                            }`}
                                    >
                                        {option}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="complete"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="glass p-12 rounded-[3rem] neon-border space-y-6"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 10, -10, 0]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-7xl"
                            >
                                🎉
                            </motion.div>

                            <h3 className="text-3xl md:text-5xl font-light text-romantic-pink italic romantic-glow">
                                Challenge Complete!
                            </h3>

                            <p className="text-romantic-light/80 text-lg md:text-xl font-light max-w-md mx-auto">
                                Our bond is unbreakable, and every answer proves how special we are together! 💕
                            </p>

                            <motion.div
                                className="flex items-center justify-center gap-2 text-romantic-pink/60"
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Heart size={20} fill="currentColor" />
                                <Sparkles size={20} />
                                <Heart size={20} fill="currentColor" />
                            </motion.div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                    setCurrentQuestion(0)
                                    setSelectedAnswer(null)
                                    setIsComplete(false)
                                }}
                                className="glass px-8 py-3 rounded-full text-romantic-light border border-romantic-pink/30 hover:border-romantic-pink/60 transition-all"
                            >
                                Play Again ✨
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Background Atmosphere */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.1, 0.2, 0.1],
                        x: [0, 50, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity }}
                    className="absolute top-1/3 right-1/4 w-[50vw] h-[50vw] bg-romantic-pink/10 blur-[120px] rounded-full"
                />
            </div>
        </section>
    )
}

export default BondChallenge
