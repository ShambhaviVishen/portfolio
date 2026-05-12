export default function Portfolio() {
  const skills = [
    "Data Structures & Algorithms",
    "Full Stack Development",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "JavaScript",
    "Java",
    "Spring Boot",
    "AWS Basics",
    "REST APIs",
    "JWT Authentication"
  ];

  const certifications = [
    "Oracle Associate Foundation Certification",
    "Spring Boot Certification",
    "Hackathon Participation Certificate"
  ];

  const dsaStats = [
    "Solved multiple DSA problems across arrays, strings, recursion, trees, graphs, and dynamic programming.",
    "Strong understanding of problem-solving approaches and optimization techniques.",
    "Practiced coding questions regularly to improve logical and analytical thinking."
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Hero Section */}
      <section className="px-6 md:px-20 py-20 border-b border-slate-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-cyan-400 text-lg mb-3">Hello, I'm</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Shambhavi Vishen
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Full Stack Developer & Problem Solver passionate about building scalable
              applications, intuitive user experiences, and impactful digital solutions.
              Skilled in DSA, modern web technologies, and backend development.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-2xl transition"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="border border-slate-600 hover:border-cyan-400 px-6 py-3 rounded-2xl transition"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-slate-700 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6">Professional Summary</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              Enthusiastic and detail-oriented Full Stack Developer with hands-on
              experience in developing responsive web applications and solving DSA problems.
              Passionate about creating impactful solutions using modern technologies.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-700">
                <h3 className="text-cyan-400 text-2xl font-bold">Full Stack</h3>
                <p className="text-slate-400 text-sm mt-1">Development</p>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-700">
                <h3 className="text-cyan-400 text-2xl font-bold">DSA</h3>
                <p className="text-slate-400 text-sm mt-1">Problem Solving</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-20 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Technical Skills</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="bg-slate-900 border border-slate-700 px-5 py-3 rounded-2xl text-slate-200 hover:border-cyan-400 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DSA Section */}
      <section className="px-6 md:px-20 py-16 bg-slate-900/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">DSA & Problem Solving</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {dsaStats.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-700 p-6 rounded-3xl shadow-lg"
              >
                <p className="text-slate-300 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-cyan-400">
                  Samadhan Setu - Civic Issue Reporting Platform
                </h3>
                <span className="bg-yellow-500/20 text-yellow-300 px-4 py-1 rounded-full text-sm">
                  Ongoing
                </span>
              </div>

              <ul className="space-y-4 text-slate-300 leading-relaxed list-disc pl-5">
                <li>
                  Building a web and mobile-friendly platform enabling citizens to report civic issues such as potholes, garbage issues, electricity faults, and broken streetlights.
                </li>
                <li>
                  Designed the complete system architecture and user flow with real-time issue status tracking.
                </li>
                <li>
                  Implemented transparency features using workflow stages like Received → In Progress → Resolved.
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "Next.js",
                  "React",
                  "Tailwind CSS",
                  "Node.js",
                  "Express.js",
                  "MongoDB",
                  "Socket.io",
                  "Mapbox",
                  "JWT",
                  "AWS S3",
                  "Cloudinary"
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="bg-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition shadow-xl">
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
                VibeX - Inspired by Spotify
              </h3>

              <ul className="space-y-4 text-slate-300 leading-relaxed list-disc pl-5">
                <li>
                  Designed and developed a responsive music streaming interface inspired by Spotify using HTML and CSS.
                </li>
                <li>
                  Built reusable UI components including playlists, sidebar navigation, and music player layouts.
                </li>
                <li>
                  Ensured smooth user experience and cross-device compatibility with modern responsive design.
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  "HTML",
                  "CSS",
                  "Responsive Design",
                  "UI/UX"
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="bg-slate-800 px-3 py-2 rounded-xl text-sm text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="px-6 md:px-20 py-20 bg-slate-900/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Certifications & Achievements</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition"
              >
                <div className="text-5xl mb-4">🏆</div>
                <h3 className="text-xl font-semibold leading-relaxed">{cert}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 md:px-20 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>

          <p className="text-slate-300 text-lg leading-relaxed mb-10">
            Open to internships, full-time opportunities, hackathons, and collaborative projects.
            Feel free to connect for opportunities and networking.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6">
              <h3 className="text-cyan-400 text-xl font-semibold mb-2">Email</h3>
              <p className="text-slate-300">shambhavivishen6@gmail.com</p>
              <a href="mailto:shambhavivishen6@gmail.com" className="text-cyan-400 underline">
  shambhavivishen6@gmail.com
</a>
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6">
              <h3 className="text-cyan-400 text-xl font-semibold mb-2">LinkedIn</h3>
              <p className="text-slate-300">linkedin.com/in/shambhavi-vishen-391758335?utm_source=share_via&utm_content=profile&utm_medium=member_android</p>
              <a
  href="https://linkedin.com/in/shambhavi-vishen-391758335?utm_source=share_via&utm_content=profile&utm_medium=member_android"
  target="_blank"
  className="text-cyan-400 underline"
>
  LinkedIn Profile
</a>
                </div>

           <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6">
              <h3 className="text-cyan-400 text-xl font-semibold mb-2">GitHub</h3>
              <p className="text-slate-300">github.com/ShambhaviVishen</p>
              <a
  href="https://github.com/ShambhaviVishen"
  target="_blank"
  className="text-cyan-400 underline"
>
  github.com/ShambhaviVishen
</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        <p>© 2026 Shambhavi Vishen. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
