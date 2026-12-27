
// import profile from "../assets/profile.webp";
import profileog from "../assets/profileog.webp";
function Hero() {
  return (
    <section
      id="home"
      className="hero-section min-h-screen bg-transparent text-white flex items-start md:items-center px-5 sm:px-6 md:px-12 pt-24 md:pt-20"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-20 items-center py-10 md:py-16">

        {/* LEFT SIDE */}
        <div className="hero-content min-w-0">

          <p className="text-gray-400 tracking-[3px] md:tracking-[4px] text-xs sm:text-sm mb-6">
            OPEN TO OPPORTUNITIES
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-5">
            Hello, I'm
            <br />
            <span className="text-gray-400">Jithina.K</span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-5">
            Python Full Stack Developer
          </h2>

          <p className="text-gray-400 leading-7 md:leading-8 text-sm sm:text-base md:text-lg max-w-xl mb-8">
            I build clean, reliable web applications with
            Python, Django and FastAPI, from the database
            to the interface.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a href="#projects" className="hero-btn hero-btn-primary">
              Explore My Work ↗
            </a>

            <a href="/resume.pdf" download className="hero-btn hero-btn-secondary">
              Download Resume ↓
            </a>
          </div>

        </div>

        {/* RIGHT SIDE - PROFILE IMAGE */}
        <div className="flex justify-center md:justify-end fade-up-delay">

          <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-80 md:h-[420px] lg:w-96 lg:h-[480px]">

            <div className="absolute inset-0 border border-gray-600 translate-x-3 translate-y-3"></div>

          <img
              src={profileog}
              alt="Jithina K - Python Full Stack Developer"
              className="hero-photo relative w-full h-full object-cover object-center grayscale rounded-lg border border-gray-700 c:\Users\user\Downloads\WhatsApp Image 2026-12-27 at 11.49.32 PM.jpeg"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
