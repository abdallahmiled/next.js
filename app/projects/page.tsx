const projects = [
  { title: 'Projet 1', description: 'Description du projet 1' },
  { title: 'Projet 2', description: 'Description du projet 2' },
]

export default function Projects() {
  return (
    <main>
      <h1>Mes Projets</h1>
      <ul>
        {projects.map((p, index) => (
          <li key={index}>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
