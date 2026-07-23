import Card from '../components/Card'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Nos Projets </h1>
        <p className="text-slate-600 mt-1">Découvrez l'ensemble de nos réalisations web et applicatives.</p>
      </div>

      {/* Grille responsive : 1 col sur mobile, 2 cols sur tablette, 3 cols sur desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Card key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}