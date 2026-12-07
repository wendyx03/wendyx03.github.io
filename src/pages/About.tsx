import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

import brain from '../assets/brain.png'

import BoardItem from '../components/ui/BoardItem'
import FunFacts from '../components/ui/FunFacts'
import AboutCode from '../components/ui/AboutCode'
import WorldClocks from '../components/ui/WorldClocks'
import SkillsCloud from '../components/ui/SkillsCloud'

type ItemId = 'facts' | 'code' | 'clocks' | 'skills'

const initialZIndexes: Record<ItemId, number> = {
    facts: 1,
    code: 2,
    clocks: 3,
    skills: 4,
}

export default function About() {
    const boardRef = useRef<HTMLDivElement>(null)

    const [resetKey, setResetKey] = useState(0)
    const [zIndexes, setZIndexes] = useState(initialZIndexes)

    function bringToFront(id: ItemId) {
        setZIndexes(previous => ({
            ...previous,
            [id]: Math.max(...Object.values(previous)) + 1,
        }))
    }

    function resetLayout() {
        setResetKey(previous => previous + 1)
        setZIndexes(initialZIndexes)
    }

    return (
        <section className="mx-auto w-full max-w-[1400px] px-6 py-8">

            <div className="mb-4 flex justify-end">
                <button
                    onClick={resetLayout}
                    className="flex items-center gap-2 rounded-full px-4 py-2
                               text-sm text-navy transition-colors
                               hover:bg-soft-peach"
                >
                    <RotateCcw size={16} />
                    Reset layout
                </button>
            </div>

            <div ref={boardRef} className="about-board">

                {/* Central brain */}
                <div className="about-brain">
                    <img
                        src={brain}
                        alt="Inside my head"
                        draggable={false}
                        className="w-full h-auto object-contain
                                   select-none pointer-events-none"
                    />
                </div>

                {/* Top left */}
                <div className="about-facts">
                    <BoardItem
                        key={`facts-${resetKey}`}
                        boardRef={boardRef}
                        zIndex={zIndexes.facts}
                        onBringToFront={() => bringToFront('facts')}
                        label="Fun facts"
                        rotation={-3}
                    >
                        <FunFacts />
                    </BoardItem>
                </div>

                {/* Top right */}
                <div className="about-code">
                    <BoardItem
                        key={`code-${resetKey}`}
                        boardRef={boardRef}
                        zIndex={zIndexes.code}
                        onBringToFront={() => bringToFront('code')}
                        label="About me code editor"
                        rotation={3}
                    >
                        <AboutCode />
                    </BoardItem>
                </div>

                {/* Bottom left */}
                <div className="about-clocks">
                    <BoardItem
                        key={`clocks-${resetKey}`}
                        boardRef={boardRef}
                        zIndex={zIndexes.clocks}
                        onBringToFront={() => bringToFront('clocks')}
                        label="World clocks"
                        rotation={-2}
                    >
                        <WorldClocks />
                    </BoardItem>
                </div>

                {/* Bottom right */}
                <div className="about-skills">
                    <BoardItem
                        key={`skills-${resetKey}`}
                        boardRef={boardRef}
                        zIndex={zIndexes.skills}
                        onBringToFront={() => bringToFront('skills')}
                        label="Skills cloud"
                    >
                        <SkillsCloud />
                    </BoardItem>
                </div>

            </div>

            <p className="mt-6 text-center text-sm text-navy/50">
                Psst... you can move things around!
            </p>

        </section>
    )
}