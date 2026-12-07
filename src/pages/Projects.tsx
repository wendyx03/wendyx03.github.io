
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

import ProjectCard from '../components/ui/ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState('')

  const project = projects.find(
    item => item.id === selectedProject
  )

  function openProject(id: string) {
    setSelectedProject(id)
    window.scrollTo(0, 0)
  }

  function backToProjects() {
    setSelectedProject('')
    window.scrollTo(0, 0)
  }

  // Individual project detail view
  if (project) {
    return (
      <section className="
        mx-auto w-[90%] max-w-6xl
        pb-16 pt-[130px] text-navy
      ">

        {/* Back button */}
        <button
          type="button"
          onClick={backToProjects}
          className="
            mb-8 flex cursor-pointer items-center gap-2
            rounded-lg border border-peach
            bg-ivory px-4 py-2 text-navy
            transition-colors
            hover:bg-navy hover:text-cream
          "
        >
          <ArrowLeft size={18} />
          Back to Projects
        </button>

        {/* Project heading */}
        <div className="mb-8">
          <p className="
            mb-2 text-sm uppercase tracking-widest
            text-terracotta
          ">
            {project.category}
          </p>

          <h1 className="
            mb-4 text-4xl font-semibold md:text-5xl
          ">
            {project.title}
          </h1>

          <p className="text-xl text-navy/80">
            {project.summary}
          </p>
        </div>

        {/* Project screenshot */}
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            className="
              mb-10 w-full rounded-2xl border border-peach
            "
          />
        )}

        {/* Project overview */}
        <div className="
          mb-10 rounded-2xl border border-peach
          bg-ivory p-6 md:p-8
        ">
          <h2 className="mb-4 text-2xl font-semibold">
            Overview
          </h2>

          <p className="text-lg leading-relaxed text-navy/90">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        {project.technologies.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold">
              Tech Stack
            </h2>

            <div className="flex flex-wrap gap-3">
              {project.technologies.map(technology => (
                <span
                  key={technology}
                  className="
                    rounded-lg border border-peach
                    bg-ivory px-4 py-2 text-navy
                  "
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Key features */}
        {project.features.length > 0 && (
          <div className="mb-10">
            <h2 className="mb-4 text-2xl font-semibold">
              Key Features
            </h2>

            <ul className="
              list-disc space-y-3 pl-6 text-lg
              text-navy/90 marker:text-terracotta
            ">
              {project.features.map(feature => (
                <li key={feature}>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

      </section>
    )
  }

  // Main projects gallery
  return (
    <section className="
      mx-auto w-[90%] max-w-6xl
      pb-16 pt-[130px] text-navy
    ">

      <div className="mb-12 text-center">
        <h1 className="
          mb-4 text-4xl font-semibold md:text-5xl
        ">
          My Projects
        </h1>

        <div className="
          mx-auto mb-5 h-[2px] w-16 bg-terracotta
        " />

        <p className="text-lg text-navy/80">
          Things I've built and worked on.
        </p>
      </div>

      {/* Responsive project cards */}
      <div className="
        grid grid-cols-1 gap-6
        sm:grid-cols-2 lg:grid-cols-3
      ">
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => openProject(project.id)}
          />
        ))}
      </div>

    </section>
  )
}
