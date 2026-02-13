import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const HeartTrail = () => {
    const [trails, setTrails] = useState([])

    useEffect(() => {
        const handleMouseMove = (e) => {
            const newTrail = {
                id: Date.now(),
                x: e.clientX,
                y: e.clientY,
                size: Math.random() * 20 + 10,
                rotation: Math.random() * 360,
            }
            setTrails((prev) => [...prev, newTrail].slice(-15))
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            <AnimatePresence>
                {trails.map((trail) => (
                    <motion.div
                        key={trail.id}
                        initial={{ opacity: 0.6, scale: 0, x: trail.x, y: trail.y, rotate: trail.rotation }}
                        animate={{ opacity: 0, scale: 1.5, y: trail.y - 100 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="absolute text-romantic-pink/40"
                        style={{ left: -10, top: -10 }}
                    >
                        <svg width={trail.size} height={trail.size} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}

export default HeartTrail
