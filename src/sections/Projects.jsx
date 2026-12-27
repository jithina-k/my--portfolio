
import ProjectCard from "../Components/ProjectCard";
import { projects } from "../data/portfolioData";
import SectionTitle from "../Components/SectionTitle";

function Projects() {
  return (
<section
  id="projects"
 className="w-full min-h-screen px-4 sm:px-6 pt-20 md:pt-28 pb-16 text-white scroll-mt-20 flex flex-col items-center overflow-x-hidden"
>
<div className="w-full max-w-[1000px] mx-auto min-w-0 px-2 sm:px-0">
  
        {/* Heading */}
        <SectionTitle
          label="What I've Built"
          title="Featured Projects"
          description="A collection of projects where I turn ideas into practical applications using modern technologies."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full min-w-0">
          {projects.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
