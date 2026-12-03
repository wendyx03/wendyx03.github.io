
import { ArrowRight, FolderCode } from 'lucide-react'
import { projects } from '../../data/projects'

type ProjectCardProps = {
project: (typeof projects)[number]
onClick: () => void
}

export default function ProjectCard({
project,
onClick,
}: ProjectCardProps) {
return (
    <button
    type="button"
    onClick={onClick}
    className="
        group flex h-full w-full cursor-pointer flex-col
        overflow-hidden rounded-2xl
        border border-white/20 bg-white/10
        text-left text-white backdrop-blur-sm
        transition-all duration-300
        hover:-translate-y-2 hover:border-white/50
        hover:bg-white/20 hover:shadow-xl
    "
    >
    {/* Project image */}
    <div className="flex h-48 w-full items-center justify-center overflow-hidden bg-black/15">
        {project.image ? (
        <img
            src={project.image}
            alt={project.title}
            className="
            h-full w-full object-cover
            transition-transform duration-300
            group-hover:scale-105
            "
        />
        ) : (
        <FolderCode
            size={56}
            strokeWidth={1}
            className="text-white/60"
        />
        )}
    </div>

    {/* Project information */}
    <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-sm text-white/60">
        {project.category}
        </p>

        <h2 className="text-2xl font-semibold">
        {project.title}
        </h2>

        <p className="leading-relaxed text-white/80">
        {project.summary}
        </p>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2">
        {project.technologies.map(technology => (
            <span
            key={technology}
            className="rounded-full bg-white/15 px-3 py-1 text-xs"
            >
            {technology}
            </span>
        ))}
        </div>

        {/* View project */}
        <div className="mt-auto flex items-center gap-2 pt-4">
        <span className="text-sm font-medium">
            View Project
        </span>

        <ArrowRight
            size={16}
            className="
            transition-transform duration-200
            group-hover:translate-x-1
            "
        />
        </div>
    </div>
    </button>
)
}
