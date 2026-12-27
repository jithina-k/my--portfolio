function SectionTitle({ label, title, description }) {
  return (
    <div className="mb-10">
      <p className="text-gray-500 text-sm tracking-[5px] uppercase mb-4">
        {label}
      </p>

      <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-white">
        {title}
        <span className="text-gray-500">.</span>
      </h2>

      {description && (
        <p className="text-gray-400 text-base leading-7 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;