import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const FloatingHearts = () => {
    const [hearts, setHearts] = useState([])

    useEffect(() => {
        const interval = setInterval(() => {
            setHearts((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    left: Math.random() * 100,
                    size: Math.random() * 20 + 10,
                    duration: Math.random() * 10 + 10,
                },
            ].slice(-20))
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    initial={{ y: '110vh', opacity: 0, x: `${heart.left}vw` }}
                    animate={{ y: '-10vh', opacity: [0, 0.5, 0] }}
                    transition={{ duration: heart.duration, ease: 'linear' }}
                    className="absolute"
                >
                    <Heart size={heart.size} className="text-romantic-pink/20 fill-romantic-pink/10" />
                </motion.div>
            ))}
        </div>
    )
}

export default FloatingHearts
