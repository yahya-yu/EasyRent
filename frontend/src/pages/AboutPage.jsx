// About the Developers page.
// TODO (students): replace the names, IDs and roles below with your real team details.

const developers = [
  { name: 'Student 1 Name', id: 'Student ID', role: 'Backend (Express, MongoDB, validation)' },
  { name: 'Student 2 Name', id: 'Student ID', role: 'Frontend (React, Redux Toolkit, CSS)' },
  { name: 'Student 3 Name', id: 'Student ID', role: 'Testing, Docker and deployment' },
];

const references = [
  { title: 'React documentation', url: 'https://react.dev/' },
  { title: 'Redux Toolkit documentation', url: 'https://redux-toolkit.js.org/' },
  { title: 'React Router documentation', url: 'https://reactrouter.com/' },
  { title: 'Express.js documentation', url: 'https://expressjs.com/' },
  { title: 'Mongoose documentation', url: 'https://mongoosejs.com/docs/' },
  { title: 'MDN – Geolocation API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API' },
  { title: 'Haversine formula (Movable Type Scripts)', url: 'https://www.movable-type.co.uk/scripts/latlong.html' },
  { title: 'Vitest documentation', url: 'https://vitest.dev/' },
  { title: 'React Testing Library documentation', url: 'https://testing-library.com/docs/react-testing-library/intro/' },
  { title: 'Docker documentation', url: 'https://docs.docker.com/' },
  { title: 'Sample item photos: Wikimedia Commons (see docs/IMAGE_CREDITS.md)', url: 'https://commons.wikimedia.org/' },
];

const aiTools = [
  {
    tool: 'Claude Code (Anthropic)',
    usage: 'Helped generate the starting code, explain concepts, and write tests. All code was reviewed, run and tested by the team.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <h1>About the developers</h1>
      <p>
        EasyRent was built for the CSSE4103 Full Stack Web Development course (Fall 2026).
        It lets people rent everyday items from others in their community.
      </p>

      <h2>Team</h2>
      <div className="dev-grid">
        {developers.map((dev) => (
          <div key={dev.name} className="dev-card">
            <h3>{dev.name}</h3>
            <p className="muted">{dev.id}</p>
            <p>{dev.role}</p>
          </div>
        ))}
      </div>

      <h2>External references</h2>
      <ul>
        {references.map((ref) => (
          <li key={ref.url}><a href={ref.url} target="_blank" rel="noreferrer">{ref.title}</a></li>
        ))}
      </ul>

      <h2>AI tools used</h2>
      <ul>
        {aiTools.map((ai) => (
          <li key={ai.tool}><strong>{ai.tool}:</strong> {ai.usage}</li>
        ))}
      </ul>
    </div>
  );
}
