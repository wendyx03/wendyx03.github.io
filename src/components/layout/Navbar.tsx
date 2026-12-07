
import { motion, MotionConfig } from 'motion/react'

type NavbarProps = {
    activePage: string
    onPageChange: (page: string) => void
}

const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Projects', page: 'projects' },
    { label: 'Travels', page: 'travels' },
    { label: 'Resume', page: 'resume' },
    { label: 'Contact', page: 'contact' },
]

export default function Navbar({
    activePage,
    onPageChange,
}: NavbarProps) {
    return (
        <header className="
            pointer-events-none fixed inset-x-0 top-0 z-50
            flex justify-center px-3 pt-5
        ">
            <MotionConfig reducedMotion="user">
                <motion.nav
                    layoutRoot
                    aria-label="Main navigation"
                    className="
                        pointer-events-auto max-w-full
                        rounded-full border border-soft-navy
                        bg-navy p-2
                        shadow-lg shadow-navy/15
                        backdrop-blur-xl font-sans
                    "
                >
                    <ul className="
                        flex flex-wrap items-center justify-center
                        gap-1 sm:gap-2
                    ">
                        {navItems.map(item => (
                            <li key={item.page}>
                                {item.page === 'resume' ? (
                                    <a
                                        href="https://www.youtube.com/watch?v=xvFZjo5PgG0"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                                            block rounded-full
                                            px-3 py-2.5 sm:px-5
                                            text-sm font-medium
                                            text-cream/90
                                            transition-colors duration-200
                                            hover:bg-white/10 hover:text-white
                                        "
                                    >
                                        {item.label}
                                    </a>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => onPageChange(item.page)}
                                        aria-current={
                                            activePage === item.page
                                                ? 'page'
                                                : undefined
                                        }
                                        className={`
                                            relative cursor-pointer
                                            rounded-full
                                            px-3 py-2.5 sm:px-5
                                            text-sm font-medium
                                            transition-colors duration-200
                                            ${
                                                activePage === item.page
                                                    ? 'text-midnight'
                                                    : 'text-cream/90 hover:bg-white/10 hover:text-white'
                                            }
                                        `}
                                    >
                                        {/* Sliding active indicator */}
                                        {activePage === item.page && (
                                            <motion.span
                                                layoutId="activeNavPill"
                                                className="
                                                    absolute inset-0
                                                    bg-cream shadow-sm
                                                "
                                                style={{
                                                    borderRadius: 9999,
                                                }}
                                                transition={{
                                                    type: 'spring',
                                                    stiffness: 380,
                                                    damping: 30,
                                                    mass: 0.8,
                                                }}
                                            />
                                        )}

                                        {/* Navigation label */}
                                        <span className="relative z-10">
                                            {item.label}
                                        </span>
                                    </button>
                                )}
                            </li>
                        ))}
                    </ul>
                </motion.nav>
            </MotionConfig>
        </header>
    )
}
