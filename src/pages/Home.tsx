
import { motion, useReducedMotion } from 'motion/react'
import {
    ArrowUpRight,
    Sparkles,
    Globe,
    Coffee,
    Code2,
    Mail,
    Plane,
} from 'lucide-react'

type HomeProps = {
    onPageChange: (page: string) => void
}

const technologies = [
    'React',
    'TypeScript',
    'Python',
    'C',
]

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.1,
        },
    },
}

const tileVariants = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
}

export default function Home({
    onPageChange,
}: HomeProps) {
    const reduceMotion = useReducedMotion()

    const hoverAnimation = reduceMotion
        ? undefined
        : { y: -5, scale: 1.01 }

    const tapAnimation = reduceMotion
        ? undefined
        : { scale: 0.98 }

    return (
        <section className="
            mx-auto w-[90%] max-w-5xl
            pb-16 pt-[130px]
        ">
            <motion.div
                variants={containerVariants}
                initial={reduceMotion ? false : 'hidden'}
                animate="visible"
                className="
                    grid grid-cols-1 gap-5
                    sm:grid-cols-2
                    lg:grid-cols-3
                "
            >

                {/* ==================== ABOUT ME ==================== */}

                <motion.button
                    type="button"
                    variants={tileVariants}
                    whileHover={hoverAnimation}
                    whileTap={tapAnimation}
                    onClick={() => onPageChange('about')}
                    className="
                        group relative flex min-h-[290px]
                        cursor-pointer flex-col justify-center
                        overflow-hidden rounded-3xl
                        border border-sand bg-ivory
                        p-8 text-left text-navy
                        shadow-sm shadow-navy/5
                        transition-shadow hover:shadow-lg
                        sm:col-span-2 sm:p-10
                    "
                >
                    <Sparkles
                        size={28}
                        strokeWidth={1.5}
                        className="
                            absolute right-6 top-6
                            text-terracotta
                            transition-transform duration-300
                            group-hover:rotate-12
                        "
                    />

                    <p className="
                        mb-5 font-sans text-xs
                        font-medium uppercase tracking-widest
                        text-terracotta
                    ">
                        Welcome to my little corner
                    </p>

                    <h1 className="
                        mb-5 font-serif text-4xl
                        font-normal leading-tight
                        sm:text-5xl lg:text-6xl
                    ">
                        Hey, I'm Wendy!
                    </h1>

                    <p className="
                        max-w-lg font-sans text-base
                        leading-relaxed text-navy/80
                    ">
                        Finance, computer science, exploring
                        the world and building cool things
                        along the way.
                    </p>

                    <div className="
                        mt-7 flex items-center gap-2
                        font-sans text-sm font-medium
                        text-terracotta
                    ">
                        A little more about me

                        <ArrowUpRight
                            size={17}
                            className="
                                transition-transform duration-300
                                group-hover:-translate-y-1
                                group-hover:translate-x-1
                            "
                        />
                    </div>
                </motion.button>

                {/* ==================== TRAVELS ==================== */}

                <motion.button
                    type="button"
                    variants={tileVariants}
                    whileHover={hoverAnimation}
                    whileTap={tapAnimation}
                    onClick={() => onPageChange('travels')}
                    className="
                        group flex min-h-[290px]
                        cursor-pointer flex-col justify-between
                        overflow-hidden rounded-3xl
                        bg-navy p-7 text-left text-cream
                        shadow-sm shadow-navy/10
                        transition-shadow hover:shadow-xl
                    "
                >
                    <div className="
                        flex items-center justify-between
                    ">
                        <Globe
                            size={27}
                            strokeWidth={1.5}
                            className="text-peach"
                        />

                        <ArrowUpRight
                            size={20}
                            className="
                                text-peach
                                transition-transform duration-300
                                group-hover:-translate-y-1
                                group-hover:translate-x-1
                            "
                        />
                    </div>

                    {/* Animated flight illustration */}
                    <div className="
                        relative my-5 h-28 w-full
                    ">
                        <svg
                            viewBox="0 0 240 120"
                            className="h-full w-full"
                            aria-hidden="true"
                        >
                            <path
                                d="
                                    M 15 100
                                    C 65 0, 110 120, 210 20
                                "
                                fill="none"
                                stroke="#D9AA90"
                                strokeWidth="1.5"
                                strokeDasharray="5 7"
                                strokeLinecap="round"
                            />

                            <circle
                                cx="15"
                                cy="100"
                                r="4"
                                fill="#D9AA90"
                            />

                            <motion.g
                                animate={
                                    reduceMotion
                                        ? undefined
                                        : {
                                            y: [0, -7, 0],
                                            rotate: [0, 5, 0],
                                        }
                                }
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                                style={{
                                    transformOrigin: '210px 20px',
                                }}
                            >
                                <g transform="
                                    translate(194, 4)
                                    rotate(-10, 16, 16)
                                ">
                                    <Plane
                                        size={32}
                                        strokeWidth={1.5}
                                        color="#FFF3E9"
                                    />
                                </g>
                            </motion.g>
                        </svg>
                    </div>

                    <div>
                        <h2 className="
                            mb-2 font-serif text-3xl
                            font-normal
                        ">
                            Travel diaries
                        </h2>

                        <p className="
                            font-sans text-sm text-peach
                        ">
                            Explore my world
                        </p>
                    </div>
                </motion.button>

                {/* ==================== CONTACT ==================== */}

                <motion.button
                    type="button"
                    variants={tileVariants}
                    whileHover={hoverAnimation}
                    whileTap={tapAnimation}
                    onClick={() => onPageChange('contact')}
                    className="
                        group flex min-h-[240px]
                        cursor-pointer flex-col
                        items-center justify-center
                        gap-4 overflow-hidden rounded-3xl
                        bg-terracotta p-7
                        text-center text-white
                        shadow-sm shadow-navy/10
                        transition-shadow hover:shadow-xl
                    "
                >
                    <Mail
                        size={46}
                        strokeWidth={1.3}
                        className="
                            transition-transform duration-300
                            group-hover:-rotate-12
                            group-hover:scale-110
                        "
                    />

                    <h2 className="
                        font-serif text-3xl font-normal
                    ">
                        Say hello!
                    </h2>

                    <div className="
                        flex items-center gap-2
                        font-sans text-sm font-medium
                    ">
                        Let's connect

                        <ArrowUpRight
                            size={16}
                            className="
                                transition-transform duration-300
                                group-hover:-translate-y-1
                                group-hover:translate-x-1
                            "
                        />
                    </div>
                </motion.button>

                {/* ==================== PROJECTS ==================== */}

                <motion.button
                    type="button"
                    variants={tileVariants}
                    whileHover={hoverAnimation}
                    whileTap={tapAnimation}
                    onClick={() => onPageChange('projects')}
                    className="
                        group flex min-h-[240px]
                        cursor-pointer flex-col justify-between
                        rounded-3xl border border-sand
                        bg-ivory p-7 text-left text-navy
                        shadow-sm shadow-navy/5
                        transition-shadow hover:shadow-lg
                    "
                >
                    <div className="
                        flex items-center justify-between
                    ">
                        <Code2
                            size={28}
                            strokeWidth={1.5}
                            className="text-terracotta"
                        />

                        <ArrowUpRight
                            size={20}
                            className="
                                text-terracotta
                                transition-transform duration-300
                                group-hover:-translate-y-1
                                group-hover:translate-x-1
                            "
                        />
                    </div>

                    <div>
                        <h2 className="
                            mb-4 font-serif text-3xl
                            font-normal
                        ">
                            What I build
                        </h2>

                        <div className="flex flex-wrap gap-2">
                            {technologies.map(technology => (
                                <span
                                    key={technology}
                                    className="
                                        rounded-full
                                        border border-sand
                                        bg-cream px-3 py-1.5
                                        font-sans text-xs
                                        font-medium text-navy
                                        transition-colors
                                        group-hover:border-peach
                                    "
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>

                    <p className="
                        mt-5 font-sans text-sm
                        font-medium text-terracotta
                    ">
                        Explore my projects
                    </p>
                </motion.button>

                {/* ==================== CURRENTLY ==================== */}

                <motion.div
                    variants={tileVariants}
                    className="
                        flex min-h-[240px] flex-col
                        justify-between rounded-3xl
                        border border-sand bg-soft-peach
                        p-7 text-navy
                    "
                >
                    <div className="
                        flex items-center justify-between
                    ">
                        <Coffee
                            size={28}
                            strokeWidth={1.5}
                        />

                        {/* Pulsing status indicator */}
                        <div className="
                            relative flex h-3 w-3
                            items-center justify-center
                        ">
                            <motion.span
                                className="
                                    absolute inset-0
                                    rounded-full bg-terracotta
                                "
                                animate={
                                    reduceMotion
                                        ? undefined
                                        : {
                                            scale: [1, 2, 1],
                                            opacity: [0.5, 0, 0.5],
                                        }
                                }
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            />

                            <span className="
                                relative h-2.5 w-2.5
                                rounded-full bg-terracotta
                            "/>
                        </div>
                    </div>

                    <div>
                        <h2 className="
                            mb-3 font-serif text-3xl
                            font-normal
                        ">
                            Currently...
                        </h2>

                        <p className="
                            font-sans text-sm leading-relaxed
                            text-navy/80
                        ">
                            Learning, coding & probably
                            planning my next trip.
                        </p>
                    </div>

                    <p className="
                        mt-5 font-sans text-xs
                        font-medium text-navy/60
                    ">
                        Always curious.
                    </p>
                </motion.div>

            </motion.div>
        </section>
    )
}
