
function ProjectCard({ project }) {
  return (
    <div
      className="group w-full min-w-0 max-w-full overflow-hidden
       border border-white/15 bg-white/[0.02] 
       rounded-lg p-3 sm:p-4 hover:border-white/40
        hover:bg-white/[0.04] hover:-translate-y-1 transition-all 
        duration-300"
          >
      {/* Project Image */}
{/* Project Image */}
<div className="w-full max-w-full h-36 sm:h-40 mb-4 rounded-md overflow-hidden relative">
  <img
    src={project.image}
    alt={project.title}
    className="block w-full h-full object-cover grayscale
    group-hover:grayscale-0
    transition-all duration-500"
  />
</div>

      {/* Project Number */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-gray-500 text-xs tracking-widest">
          PROJECT / {project.number}
        </span>
        <span className="text-gray-600 text-sm">↗</span>
      </div>

      {/* Category */}
      <p className="text-gray-500 text-xs uppercase tracking-widest mb-2 break-words">
        {project.category}
      </p>

      {/* Title */}
      <h3 className="text-lg sm:text-xl font-semibold mb-3 break-words group-hover:text-gray-300 transition">
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-6 mb-5 break-words">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="text-xs text-gray-300 border border-white/15
            rounded-full px-2.5 sm:px-3 py-1.5 max-w-full break-words"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* GitHub Link */}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm
          text-white hover:text-gray-400 transition"
        >
          View on GitHub <span>↗</span>
        </a>
      )}
    </div>
  );
}

export default ProjectCard;
