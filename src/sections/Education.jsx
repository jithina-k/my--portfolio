
function Education() {
  const education = [
    {
      period: "2023 – 2026",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Pilathara Co-operative Arts and Science College, Kannur",
      description:
        "Built a foundation in programming, computer applications, databases, and software development.",
    },
    {
      period: "Present",
      degree: "Python Django Full Stack Development with Gen AI",
      institution: "HACA Tech School, Kozhikode",
      description:
        "Learning full stack development, backend technologies, frontend development, and Generative AI.",
    },
  ];

  return (
<section
  id="education"
  className="w-full min-h-screen px-6 pb-32 text-white scroll-mt-20"
  style={{ paddingTop: "120px" }}
>
<div
  className="w-full mx-auto"
  style={{ maxWidth: "1200px" }}
>
        {/* Heading */}
        <div className="text-center mb-24 md:translate-x-12">
          <p className="text-gray-500 text-sm tracking-[5px] uppercase mb-4">
            My Background
          </p>

          <h2 className="text-5xl md:text-6xl font-semibold mb-5">
            Education<span className="text-gray-500">.</span>
          </h2>

          <p className="text-gray-400 text-lg">
            My academic journey and professional training.
          </p>
        </div>
       <br />
        
        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto md:translate-x-12">
          {/* Center connecting line */}
<div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-white/30 md:-translate-x-1/2" />
          {education.map((item, index) => (
            <div
              key={index}
className="relative grid grid-cols-[24px_1fr] md:grid-cols-2 mb-20 md:mb-32 last:mb-0"            >

              {/* Timeline dot */}
<div className="absolute left-3 md:left-1/2 top-2 -translate-x-1/2 z-20">
<div className="w-5 h-5 rounded-full border-2 border-white bg-black ring-4 ring-black" />              </div>

              {/* Education details */}
<div
  className={`col-start-2 text-left md:col-start-${
    index === 0 ? "1" : "2"
  } md:text-${index === 0 ? "right" : "left"}`}
  style={{
    paddingLeft: index === 0 ? "0" : "0",
    paddingRight: index === 0 ? "0" : "0",
  }}
>
                {/* Year */}
<p className="relative z-20 inline-block bg-[#0b0b0b] text-white text-sm md:text-base tracking-wider px-3 py-2 mb-5 whitespace-nowrap">
  {item.period}
</p>

                <h3 className="text-2xl md:text-3xl font-semibold mb-5 leading-snug">
                  {item.degree}
                </h3>

                <p className="text-gray-200 text-lg mb-5 leading-7">
                  {item.institution}
                </p>

                <p className="text-gray-400 text-base md:text-lg leading-8">
                  {item.description}
                </p>
              </div>
                     <br />


            </div>
          ))}
        </div>

   
      </div>
    </section>
  );
}

export default Education;
