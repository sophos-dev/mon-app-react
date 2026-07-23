import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

interface CardProps {
  project: Project
}

export default function Card({ project }: CardProps) {
  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
          {project.category}
        </span>
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {project.title}
        </h3>
        <p className="text-slate-600 text-sm mb-4 flex-1">
          {project.shortDescription}
        </p>
        <Link 
          to={`/projects/${project.id}`}
          className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-medium text-sm rounded-lg hover:bg-indigo-700 transition-colors mt-auto"
        >
          Voir les détails
        </Link>
      </div>
    </div>
  )
}