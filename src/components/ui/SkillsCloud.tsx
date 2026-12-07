import { motion } from 'motion/react'
import { Icon } from '@iconify/react'
import {
    SiJavascript,
    SiTypescript,
    SiC,
    SiReact,
} from 'react-icons/si'

import excelIcon from '@iconify-icons/vscode-icons/file-type-excel'
import powerpointIcon from '@iconify-icons/vscode-icons/file-type-powerpoint'

const skills = [
    {
        name: 'Excel',
        logo: <Icon icon={excelIcon} />,
        size: 76,
        x: 17,
        y: 30,
        rotation: -13,
    },
    {
        name: 'JavaScript',
        logo: <SiJavascript color="#F7DF1E" />,
        size: 62,
        x: 49,
        y: 19,
        rotation: 9,
    },
    {
        name: 'TypeScript',
        logo: <SiTypescript color="#3178C6" />,
        size: 56,
        x: 83,
        y: 37,
        rotation: 14,
    },
    {
        name: 'C',
        logo: <SiC color="#00599C" />,
        size: 63,
        x: 45,
        y: 55,
        rotation: -7,
    },
    {
        name: 'PowerPoint',
        logo: <Icon icon={powerpointIcon} />,
        size: 73,
        x: 78,
        y: 78,
        rotation: -11,
    },
    {
        name: 'React',
        logo: <SiReact color="#249AB8" />,
        size: 60,
        x: 19,
        y: 79,
        rotation: 13,
    },
]

export default function SkillsCloud() {
    return (
        <div className="relative mx-auto aspect-square w-full max-w-[320px]">

            {skills.map(skill => (
                <div
                    key={skill.name}
                    className="absolute"
                    style={{
                        left: `${skill.x}%`,
                        top: `${skill.y}%`,
                        transform: 'translate(-50%, -50%)',
                    }}
                >
                    <motion.div
                        initial={{
                            rotate: skill.rotation,
                        }}
                        whileHover={{
                            scale: 1.2,
                            rotate: 0,
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 18,
                        }}
                        className="group relative flex items-center justify-center"
                        role="img"
                        aria-label={skill.name}
                    >
                        <div
                            className="flex items-center justify-center
                                       [&>svg]:h-full [&>svg]:w-full"
                            style={{
                                width: skill.size,
                                height: skill.size,
                            }}
                        >
                            {skill.logo}
                        </div>

                        {/* Skill name on hover */}
                        <span
                            className="pointer-events-none absolute -bottom-8
                                       whitespace-nowrap rounded-full
                                       bg-navy px-3 py-1 text-xs text-cream
                                       opacity-0 transition-opacity
                                       group-hover:opacity-100"
                        >
                            {skill.name}
                        </span>
                    </motion.div>
                </div>
            ))}

        </div>
    )
}