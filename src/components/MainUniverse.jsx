import React, { useState, useRef, useEffect } from 'react'
import FloatingHearts from './MainUniverseSub/FloatingHearts'
import HeroSection from './MainUniverseSub/HeroSection'
import HeartfeltMessage from './MainUniverseSub/HeartfeltMessage'
import ScrollStory from './MainUniverseSub/ScrollStory'
import InfiniteHugSanctuary from './MainUniverseSub/InfiniteHugSanctuary'
import MilestoneRoad from './MainUniverseSub/MilestoneRoad'
import VoiceMessage from './MainUniverseSub/VoiceMessage'
import SpecialSurprise from './MainUniverseSub/SpecialSurprise'
import ReasonsWhy from './MainUniverseSub/ReasonsWhy'
import BondChallenge from './MainUniverseSub/BondChallenge'
import LoveLetter from './MainUniverseSub/LoveLetter'
import ProposalSection from './MainUniverseSub/ProposalSection'
import SecretEasterEgg from './MainUniverseSub/SecretEasterEgg'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MainUniverse = ({ audioRef }) => {
    const [isMuted, setIsMuted] = useState(false)
    const containerRef = useRef(null)

    useEffect(() => {
        // Advanced GSAP Parallax for background glows
        gsap.to(".bg-glow-1", {
            yPercent: 100,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true
            }
        })

        gsap.to(".bg-glow-2", {
            yPercent: -100,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true
            }
        })
    }, [])

    return (
        <div ref={containerRef} className="relative z-10 w-full">
            <FloatingHearts />
            <HeroSection isMuted={isMuted} setIsMuted={setIsMuted} audioRef={audioRef} />
            <HeartfeltMessage />
            <ScrollStory />
            <InfiniteHugSanctuary />
            <MilestoneRoad />
            <VoiceMessage />
            <SpecialSurprise />
            <ReasonsWhy />
            <BondChallenge />
            <LoveLetter />
            <ProposalSection />
            <SecretEasterEgg />

            {/* Background Glow Elements with parallax classes */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="bg-glow-1 absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-romantic-pink/10 blur-[150px] rounded-full" />
                <div className="bg-glow-2 absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-romantic-purple/10 blur-[150px] rounded-full" />
            </div>
        </div>
    )
}

export default MainUniverse
