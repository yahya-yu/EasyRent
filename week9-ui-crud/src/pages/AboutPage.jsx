// About the developers.
// TODO: put your real names here.
const team = [
  { name: 'Student 1 Name', role: 'Backend (Express, MongoDB), Docker and deployment' },
  { name: 'Student 2 Name', role: 'Frontend (React, CSS), testing and Figma prototype' },
];

const technologies = ['React', 'Redux Toolkit', 'Node.js and Express', 'MongoDB', 'Docker', 'Figma'];

export default function AboutPage({ onReset }) {
  return (
    <div>
      <h1>About EasyRent</h1>
      <p>EasyRent lets people rent everyday items from others near them.</p>

      <h2>Team</h2>
      <div className="grid team-grid">
        {team.map((person) => (
          <div key={person.name} className="card box">
            <div className="avatar">{person.name.charAt(0)}</div>
            <h3>{person.name}</h3>
            <p className="muted">{person.role}</p>
          </div>
        ))}
      </div>

      <h2>Technologies we will use</h2>
      <ul>
        {technologies.map((t) => <li key={t}>{t}</li>)}
      </ul>

      <h2>AI tools we will use</h2>
      <p>Claude and ChatGPT, to help us understand and write code. We check and test everything ourselves.</p>

      <button className="btn btn-light reset" onClick={onReset}>Reset sample data</button>
    </div>
  );
}
