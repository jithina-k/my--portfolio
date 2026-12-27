import Footer from "../layout/Footer";

function Contact() {
  return (
    <section
      id="contact"
      className="w-full min-h-screen px-5 md:px-8 pb-0 text-white scroll-mt-20 flex flex-col"
      style={{ paddingTop: "140px" }}
    >
      {/* Main Contact Content */}
      <div className="w-full max-w-[1200px] mx-auto flex-1 pt-8 md:pl-8 md:translate-x-24">

        {/* Heading */}
        <div className="mb-16">
          <p className="text-gray-500 text-sm tracking-[5px] uppercase mb-4">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold mb-5">
            Let's Connect<span className="text-gray-500">.</span>
          </h2>

          <p className="text-gray-300 text-base leading-8 max-w-2xl">
            I'm currently looking for opportunities to start my career
            as a Full Stack Developer. Feel free to contact me for
            opportunities, collaborations, or just to say hello.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold mb-10">
              Contact Information
            </h3>

            <div className="space-y-10">

              {/* Email */}
              <div>
                <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">
                  Email
                </p>

                <a
                  href="mailto:jithina303@gmail.com"
                  className="text-gray-300 text-base md:text-lg hover:text-white transition"
                >
                  jithina303@gmail.com ↗
                </a>
              </div>

              {/* GitHub */}
              <div>
                <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">
                  GitHub
                </p>

                <a
                  href="https://github.com/jithina-k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 text-base md:text-lg hover:text-white transition"
                >
                  github.com/jithina-k ↗
                </a>
              </div>

              {/* LinkedIn */}
              <div>
                <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">
                  LinkedIn
                </p>

                <a
                  href="https://linkedin.com/in/jithina-k"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 text-base md:text-lg hover:text-white transition"
                >
                  linkedin.com/in/jithina-k ↗
                </a>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-semibold mb-10">
              Send Me a Message
            </h3>

            <form
              action="https://formsubmit.co/jithina303@gmail.com"
              method="POST"
              className="space-y-7"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Message"
              />

              <input
                type="hidden"
                name="_captcha"
                value="false"
              />

              {/* Name */}
              <div>
                <label className="text-gray-400 text-sm mb-3 block">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-white/[0.03] border border-white/15 rounded-md px-5 py-4 text-base text-white outline-none focus:border-white/50 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-gray-400 text-sm mb-3 block">
                  Your Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white/[0.03] border border-white/15 rounded-md px-5 py-4 text-base text-white outline-none focus:border-white/50 transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-gray-400 text-sm mb-3 block">
                  Message
                </label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  required
                  className="w-full bg-white/[0.03] border border-white/15 rounded-md px-5 py-4 text-base text-white outline-none focus:border-white/50 transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="px-8 py-4 border border-white/30 rounded-md text-base text-white hover:bg-white hover:text-black transition duration-300"
              >
                Send Message ↗
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Footer stays at the bottom */}
      <Footer />
    </section>
  );
}

export default Contact;