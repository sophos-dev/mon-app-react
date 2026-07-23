import { useParams, Link, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  // Recherche du projet correspondant à l'ID de l'URL
  const project = projects.find((p) => p.id === Number(id))

  // Si l'ID n'existe pas dans nos données
  if (!project) {
    return (
      <div className="text-center py-12 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Projet introuvable 🔍</h2>
        <p className="text-slate-600">Le projet demandé n'existe pas ou a été déplacé.</p>
        <button 
          onClick={() => navigate('/projects')}
          className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Retour aux projets
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link 
        to="/projects"
        className="inline-flex items-center text-sm font-medium text-indigo-600 hover:underline mb-2"
      >
        ← Retour à la liste des projets
      </Link>

      <img 
        src={project.image} 
        alt={project.title} 
        className="w-full h-72 object-cover rounded-xl shadow-sm"
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-800">{project.title}</h1>
        
        <p className="text-slate-700 leading-relaxed text-lg">
          {project.fullDescription}
        </p>

        <div className="pt-4 border-t">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Technologies utilisées :</h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <span key={index} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm font-medium rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}