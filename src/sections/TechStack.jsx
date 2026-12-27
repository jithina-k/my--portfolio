
const technologies = [
  { name: "Python", icon: "python/python-original.svg" },
  { name: "MySQL", icon: "mysql/mysql-original.svg" },
  { name: "HTML5", icon: "html5/html5-original.svg" },
  { name: "CSS3", icon: "css3/css3-original.svg" },
  { name: "JavaScript", icon: "javascript/javascript-original.svg" },
  { name: "React", icon: "react/react-original.svg" },
  { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
  { name: "Django", icon: "django/django-plain.svg" },
  { name: "GitHub", icon: "github/github-original.svg" },
  { name: "VS Code", icon: "vscode/vscode-original.svg" },
  { name: "C", icon: "c/c-original.svg" },
  { name: "C++", icon: "cplusplus/cplusplus-original.svg" },
];

function TechStack() {
  return (
    <section className="tech-section">
      <div className="tech-track">
        {[...technologies, ...technologies].map((tech, index) => (
          <div className="tech-item" key={index} title={tech.name}>
            <img
              src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}`}
              alt={tech.name}
              className="tech-logo"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechStack;
