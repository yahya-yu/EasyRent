// About the team. TODO: put your real names here.
const team = [
  { name: 'Student 1 Name', role: 'Backend and Docker' },
  { name: 'Student 2 Name', role: 'Frontend, testing and Figma' },
];

export default function AboutPage() {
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
    </div>
  );
}
