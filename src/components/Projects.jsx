export default function Projects() {
  const projects = [
    { title: "Expression Tracker", desc: "Emotion analysis using deep learning" },
    { title: "AI Recruitment System", desc: "LLM-powered resume evaluation" },
    { title: "SafeStreet", desc: "AI road damage detection" }
  ];

  return (
    <section className="section">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((p, i) => (
          <div key={i} className="card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
