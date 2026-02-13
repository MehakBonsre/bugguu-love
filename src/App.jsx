import React, { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LockScreen from './components/LockScreen'
import ValentineInvitation from './components/ValentineInvitation'
import IntroSequence from './components/IntroSequence'
import MainUniverse from './components/MainUniverse'
import HeartTrail from './components/HeartTrail'

function App() {
    const [stage, setStage] = useState('lock') // lock, valentine, intro, universe
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
    const audioRef = useRef(null)

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY })
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    const handleUnlock = () => {
        setStage('valentine')
    }

    const handleValentineAccept = () => {
        setStage('intro')
    }

    return (
        <div className="min-h-screen w-full relative overflow-hidden bg-[#0d0106]">
            {/* Background Music - User controlled, no auto-play */}
            <audio
                ref={audioRef}
                loop
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
            />

            <HeartTrail />

            <AnimatePresence mode="wait">
                {stage === 'lock' && (
                    <LockScreen key="lock" onUnlock={handleUnlock} />
                )}
                {stage === 'valentine' && (
                    <ValentineInvitation key="valentine" onAccept={handleValentineAccept} />
                )}
                {stage === 'intro' && (
                    <IntroSequence key="intro" onComplete={() => setStage('universe')} />
                )}
                {stage === 'universe' && (
                    <MainUniverse key="universe" audioRef={audioRef} />
                )}
            </AnimatePresence>

            {/* Global Background Particles/Glow */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-romantic-purple/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-romantic-pink/10 blur-[120px] rounded-full" />
            </div>
        </div>
    )
}

export default App
