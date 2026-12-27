
const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    subtitle: "Writing and problem solving",
    skills: ["Python", "JavaScript", "C", "C++"],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Building user interfaces",
    skills: ["HTML5", "CSS3", "React", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Backend Development",
    subtitle: "Server-side development",
    skills: ["Django", "FastAPI", "REST APIs"],
  },
  {
    number: "04",
    title: "Database",
    subtitle: "Data storage and management",
    skills: ["MySQL", "SQL"],
  },
  {
    number: "05",
    title: "Tools & Technologies",
    subtitle: "Development workflow",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

function Skills() {
  const icons = [
    "python/python-original.svg",
    "react/react-original.svg",
    "django/django-plain.svg",
    "mysql/mysql-original.svg",
    "javascript/javascript-original.svg",
    "html5/html5-original.svg",
    "css3/css3-original.svg",
    "cplusplus/cplusplus-original.svg",
    "c/c-original.svg",
    "github/github-original.svg",
    "vscode/vscode-original.svg",
    "tailwindcss/tailwindcss-original.svg",
    "fastapi/fastapi-original.svg",
    "python/python-original.svg",
    "react/react-original.svg",
    "mysql/mysql-original.svg",
  ];

  return (
    <section
      id="skills"
      className="skills-section relative w-full min-h-screen px-8 pt-16 pb-16"
    >
      {/* Floating Technology Icons */}
      <div className="skills-icon-flow">
        {icons.map((icon, index) => (
          <img
            key={index}
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}`}
            alt=""
          />
        ))}
      </div>

      <div className="skills-container relative z-10 w-full max-w-[1200px] mx-auto">

        {/* Heading */}
        <div className="skills-heading mb-16">
          <p className="skills-label text-sm tracking-[5px] mb-5">
            MY EXPERTISE
          </p>

          <h2 className="text-5xl md:text-6xl font-semibold mb-6">
            Skills<span>.</span>
          </h2>

          <p className="skills-description text-base md:text-lg leading-8 max-w-2xl">
            Technologies and tools I use to build web applications
            and develop practical solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

          {skillGroups.map((group) => (
            <div
              className="skill-card min-h-[260px] p-8"
              key={group.number}
            >

              <div className="skill-card-top flex items-center gap-4 mb-8">
                <span className="skill-number text-sm">
                  {group.number}
                </span>

                <span className="skill-line flex-1"></span>
              </div>

              <h3 className="text-xl md:text-2xl font-semibold mb-4">
                {group.title}
              </h3>

              <p className="skill-subtitle text-base mb-7">
                {group.subtitle}
              </p>

              <div className="skill-tags flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-4 py-2"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;
