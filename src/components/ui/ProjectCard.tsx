
import { ArrowRight, FolderCode } from 'lucide-react'
import type { projects } from '../../data/projects'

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
        border border-sand bg-ivory
        text-left text-navy
        shadow-sm shadow-navy/5
        transition-all duration-300
        hover:-translate-y-2 hover:border-terracotta
        hover:shadow-xl hover:shadow-navy/10
      "
    >
      {/* Project image */}
      <div className="
        flex h-48 w-full items-center justify-center
        overflow-hidden bg-soft-peach
      ">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="
              h-full w-full object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <FolderCode
            size={56}
            strokeWidth={1}
            className="text-navy/70"
          />
        )}
      </div>

      {/* Project information */}
      <div className="flex w-full flex-1 flex-col gap-3 p-6">

        {/* Category */}
        <p className="
          font-sans text-xs font-medium
          uppercase tracking-widest text-terracotta
        ">
          {project.category}
        </p>

        {/* Project title */}
        <h2 className="font-serif text-2xl font-semibold text-navy">
          {project.title}
        </h2>

        {/* Short description */}
        <p className="
          font-sans text-sm leading-relaxed text-navy/75
        ">
          {project.summary}
        </p>

        {/* Technology tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.map(technology => (
            <span
              key={technology}
              className="
                rounded-full border border-sand
                bg-cream px-3 py-1
                font-sans text-xs text-navy
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* View project */}
        <div className="
          mt-auto flex items-center justify-between
          border-t border-sand pt-4
          font-sans text-terracotta
        ">
          <span className="text-sm font-semibold">
            View Project
          </span>

          <ArrowRight
            size={18}
            className="
              transition-transform duration-300
              group-hover:translate-x-1
            "
          />
        </div>

      </div>
    </button>
  )
}
