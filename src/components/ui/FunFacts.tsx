
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
    ChevronLeft,
    ChevronRight,
    Pause,
    Play,
} from 'lucide-react'

const facts = [
    "I was born and raised in Shanghai.",
    "I switched from finance and accounting to finance and computer science.",
    "I survived COMP2521 over the summer.",
]

export default function FunFacts() {
    const [currentFact, setCurrentFact] = useState(0)
    const [paused, setPaused] = useState(false)
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)

    const reduceMotion = useReducedMotion()

    function changeFact(direction: number) {
        setCurrentFact(previous =>
            (previous + direction + facts.length) % facts.length
        )
    }

    useEffect(() => {
        if (paused || hovered || focused || reduceMotion) return

        const timer = window.setTimeout(() => {
            setCurrentFact(previous =>
                (previous + 1) % facts.length
            )
        }, 5000)

        return () => window.clearTimeout(timer)
    }, [currentFact, paused, hovered, focused, reduceMotion])

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setFocused(false)
                }
            }}
            className="
                relative flex min-h-[230px] flex-col
                bg-soft-peach p-6 text-navy
                shadow-md shadow-navy/10
            "
        >
            <span className="washi-tape" />

            <h2 className="
                mb-4 font-handwritten text-4xl
                font-semibold
            ">
                Fun facts about me
            </h2>

            <div className="
                flex min-h-[100px] flex-1
                items-center justify-center
                overflow-hidden text-center
            ">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                        key={currentFact}
                        initial={{
                            opacity: 0,
                            x: reduceMotion ? 0 : 15,
                        }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{
                            opacity: 0,
                            x: reduceMotion ? 0 : -15,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.2,
                        }}
                        className="
                            font-handwritten text-2xl
                            leading-snug
                        "
                    >
                        {facts[currentFact]}
                    </motion.p>
                </AnimatePresence>
            </div>

            {/* Slideshow controls */}
            <div
                onPointerDown={event => event.stopPropagation()}
                onKeyDown={event => event.stopPropagation()}
                className="
                    mt-4 flex items-center justify-between
                "
            >
                <button
                    type="button"
                    aria-label="Previous fact"
                    onClick={() => changeFact(-1)}
                    className="
                        cursor-pointer rounded-full p-2
                        transition-colors
                        hover:bg-peach/40
                    "
                >
                    <ChevronLeft size={22} />
                </button>

                <div className="flex items-center gap-2">
                    {facts.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            aria-label={`Show fact ${index + 1}`}
                            aria-current={currentFact === index}
                            onClick={() => setCurrentFact(index)}
                            className={`
                                h-2.5 w-2.5 cursor-pointer
                                rounded-full transition-colors
                                ${
                                    currentFact === index
                                        ? 'bg-terracotta'
                                        : 'bg-peach'
                                }
                            `}
                        />
                    ))}
                </div>

                <button
                    type="button"
                    aria-label="Next fact"
                    onClick={() => changeFact(1)}
                    className="
                        cursor-pointer rounded-full p-2
                        transition-colors
                        hover:bg-peach/40
                    "
                >
                    <ChevronRight size={22} />
                </button>

                {!reduceMotion && (
                    <button
                        type="button"
                        aria-label={
                            paused ? 'Play slideshow' : 'Pause slideshow'
                        }
                        onClick={() => setPaused(previous => !previous)}
                        className="
                            cursor-pointer rounded-full p-2
                            hover:bg-peach/40
                        "
                    >
                        {paused
                            ? <Play size={14} />
                            : <Pause size={14} />
                        }
                    </button>
                )}
            </div>
        </div>
    )
}