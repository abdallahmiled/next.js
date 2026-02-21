import ProjectCard from '../components/ProjectCard'

const projects = [
  { title: 'Projet 1', description: 'Description du projet 1', image: '/project1.png' },
  { title: 'Projet 2', description: 'Description du projet 2', image: '/project2.png' },
]

export default function Projects() {
  return (
    <main>
      <h1>Mes Projets</h1>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {projects.map((p, index) => (
          <ProjectCard key={index} project={p} />
        ))}
      </div>
    </main>
  )
}

