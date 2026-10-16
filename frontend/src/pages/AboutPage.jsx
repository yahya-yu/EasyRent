// About the Developers page.
// TODO (students): replace the names and roles below with your real team details.

const developers = [
  { name: 'Student 1 Name', role: 'Backend (Express, MongoDB, validation)' },
  { name: 'Student 2 Name', role: 'Frontend (React, Redux Toolkit, CSS)' },
  { name: 'Student 3 Name', role: 'Testing, Docker and deployment' },
];

const technologies = [
  'React',
  'Redux Toolkit',
  'Node.js and Express',
  'MongoDB (Mongoose)',
  'Browser Geolocation API',
  'Vitest and React Testing Library',
  'Docker',
  'Figma (prototype)',
  'Item photos from Wikimedia Commons',
];

export default function AboutPage() {
  return (
    <div>
      <h1>About the developers</h1>

      <h2>Team</h2>
      <div className="dev-grid">
        {developers.map((dev) => (
          <div key={dev.name} className="dev-card">
            <h3>{dev.name}</h3>
            <p>{dev.role}</p>
          </div>
        ))}
      </div>

      <h2>Technologies we used</h2>
      <ul>
        {technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <h2>AI tools used</h2>
      <p>
        We used AI (Claude by Anthropic) to help us write and understand the code.
        We reviewed, ran and tested all the code ourselves.
      </p>
    </div>
  );
}
