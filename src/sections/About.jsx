
function About() {
  const details = [
    {
      number: "01",
      title: "Education",
      value: "BCA Graduate",
      description: "Computer Applications",
    },
    {
      number: "02",
      title: "Specialization",
      value: "Python Full Stack",
      description: "Django, FastAPI & MySQL",
    },
    {
      number: "03",
      title: "Currently Learning",
      value: "Generative AI",
      description: "Expanding my technical skills",
    },
    {
      number: "04",
      title: "Career Goal",
      value: "Software Developer",
      description: "Seeking internship opportunities",
    },
  ];

  return (
<section
  id="about"
  className="about-content min-h-screen w-full flex items-center
  bg-transparent text-white
  py-24 md:py-20 px-10 sm:px-16 lg:px-28"
>
<div className="w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
          <span className="w-10 h-px bg-gray-500"></span>
          <p className="text-gray-400 text-xs tracking-[0.3em] uppercase">
            About Me
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left side */}
          <div className="max-w-xl">

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-7">
              A little about
              <span className="block text-gray-500">
                who I am.
              </span>
            </h2>

            <p className="text-gray-300 text-base md:text-lg leading-8 mb-5">
              I'm Jithina, a BCA graduate with a strong interest in
              building web applications and solving real-world
              problems through technology.
            </p>

            <p className="text-gray-400 text-sm md:text-base leading-8 mb-5">
                  I enjoy developing practical solutions, working with
                  backend technologies, building REST APIs, and managing
                   databases.
            </p>

            <p className="text-gray-400 text-sm md:text-base leading-8">
              I'm looking for an opportunity to start my career as a
               Full Stack Developer, contribute to meaningful projects,
               and grow through real-world experience.
            </p>

            <div className="flex items-center gap-3 mt-8">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-gray-400 text-sm">
                Open to Internship Opportunities
              </span>
            </div>
          </div>

          {/* Right side cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {details.map((item) => (
              <div
                key={item.number}
                className="group min-h-40 border border-[#292929] bg-[#111111]
                rounded-lg p-5 transition-all duration-300
                hover:border-gray-500 hover:bg-[#161616]"
              >
                <div className="flex justify-between items-center mb-7">
                  <span className="text-gray-600 text-xs">
                    {item.number}
                  </span>

                  <span className="w-7 h-px bg-gray-700 group-hover:bg-white transition-colors"></span>
                </div>

                <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
                  {item.title}
                </p>

                <h3 className="text-lg font-semibold text-gray-100 mb-2">
                  {item.value}
                </h3>

                <p className="text-gray-500 text-sm">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
