export default function Skills() {
  const skills = [
    { name: "React", level: "90%" },
    { name: "Node.js", level: "85%" },
    { name: "MongoDB", level: "80%" },
    { name: "AI / ML", level: "75%" }
  ];

  return (
    <section className="section dark">
      <h2>Skills</h2>
      {skills.map((skill, index) => (
        <div key={index} className="skill">
          <span>{skill.name}</span>
          <div className="bar">
            <div className="progress" style={{ width: skill.level }}></div>
          </div>
        </div>
      ))}
    </section>
  );
}
