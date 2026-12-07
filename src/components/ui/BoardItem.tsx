
import { useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import { motion, useMotionValue, useReducedMotion } from 'motion/react'

type BoardItemProps = {
    children: ReactNode
    boardRef: RefObject<HTMLDivElement | null>
    className?: string
    rotation?: number
    zIndex: number
    onBringToFront: () => void
    label: string
}

export default function BoardItem({
    children,
    boardRef,
    className = '',
    rotation = 0,
    zIndex,
    onBringToFront,
    label,
}: BoardItemProps) {
    const itemRef = useRef<HTMLDivElement>(null)
    const reduceMotion = useReducedMotion()

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    return (
        <motion.div
            ref={itemRef}
            drag
            dragConstraints={boardRef}
            dragMomentum={false}
            dragElastic={0}
            onPointerDown={onBringToFront}
            onDragStart={onBringToFront}
            whileDrag={
                reduceMotion
                    ? undefined
                    : { scale: 1.03 }
            }
            style={{
                x,
                y,
                zIndex,
                touchAction: 'none',
            }}
            tabIndex={0}
            role="group"
            aria-label={`${label}. Drag or use arrow keys to move.`}
            onKeyDown={event => {
                if (event.target !== event.currentTarget) return


                const directions: Record<string, number[]> = {
                    ArrowLeft: [-10, 0],
                    ArrowRight: [10, 0],
                    ArrowUp: [0, -10],
                    ArrowDown: [0, 10],
                }

                const direction = directions[event.key]

                if (!direction) return

                event.preventDefault()
                onBringToFront()

                const board = boardRef.current
                const item = itemRef.current

                if (!board || !item) return

                const bounds = board.getBoundingClientRect()
                const rect = item.getBoundingClientRect()

                const dx = Math.max(
                    bounds.left - rect.left,
                    Math.min(
                        direction[0],
                        bounds.right - rect.right
                    )
                )

                const dy = Math.max(
                    bounds.top - rect.top,
                    Math.min(
                        direction[1],
                        bounds.bottom - rect.bottom
                    )
                )

                x.set(x.get() + dx)
                y.set(y.get() + dy)
            }}
            className={`
                relative cursor-grab select-none
                active:cursor-grabbing
                focus-visible:outline-2
                focus-visible:outline-terracotta
                ${className}
            `}
        >
            <div
                className="h-full"
                style={{
                    transform: `rotate(${rotation}deg)`,
                }}
            >
                {children}
            </div>
        </motion.div>
    )
}