import './App.css';


function AboutMe() {
  const skills = [
    { name: "Node.js", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "SQL", level: 75 },
    { name: "C++", level: 70 },
    { name: "Microsoft PowerPoint", level: 85 },
    { name: "Data entry", level: 90 },
  ];

  const tools = ["Git", "Postman", "Docker", "VS Code", "npm"];

  const projects = [
    { title: "Car rental booking system", stack: "Node.js, MongoDB", link: "#" },
    { title: "Fleet management dashboard", stack: "React, Node.js", link: "#" },
    { title: "Car rental payments API", stack: "Node.js, MongoDB, Stripe", link: "#" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
      <section className="bg-white rounded-xl border border-gray-200 overflow-hidden max-w-3xl w-full">
        <div className="bg-blue-50 px-8 pt-8">
          <div className="flex gap-5 items-end justify-between pb-6 flex-wrap">
            <div className="flex gap-5 items-end">
              <div className="w-22 h-22 rounded-full bg-white border-4 border-white flex items-center justify-center text-3xl font-medium text-blue-700 flex-shrink-0">
                S
              </div>
              <div className="pb-1">
                <h2 className="text-xl font-medium text-blue-700 mb-0.5">Sheeza</h2>
                <p className="text-sm text-blue-700/85">Backend developer, Lahore, Pakistan</p>
              </div>
            </div>
            <a href="/resume.pdf" download className="flex items-center gap-1.5 text-sm font-medium bg-white text-blue-700 rounded px-4 py-2 mb-6 hover:bg-blue-50">
              Resume
            </a>
          </div>
        </div>

        <div className="px-8 pt-7 pb-8">
          <p className="text-base leading-relaxed mb-6">
            Hi, I'm <span className="font-medium">Sheeza</span> - a backend developer
            based in Lahore. I enjoy building things for the web and learning
            new technologies.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
            <div className="bg-gray-50 rounded-lg p-3.5">
              <p className="text-xs text-gray-500 mb-1.5">Experience</p>
              <p className="text-sm font-medium">2+ years</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3.5">
              <p className="text-xs text-gray-500 mb-1.5">Education</p>
              <p className="text-sm font-medium">BS computer science</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3.5">
              <p className="text-xs text-gray-500 mb-1.5">Languages</p>
              <p className="text-sm font-medium">English, Urdu</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3.5">
              <p className="text-xs text-gray-500 mb-1.5">Availability</p>
              <p className="text-sm font-medium">Open to work</p>
            </div>
          </div>

          <p className="text-xs text-gray-500 mb-3">Skills</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 mb-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1.5">
                  <span className="text-sm">{skill.name}</span>
                  <span className="text-sm text-gray-500">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: skill.level + "%" }} />
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mb-2">Tools</p>
          <div className="flex gap-2 flex-wrap mb-7">
            {tools.map((tool) => (
              <span key={tool} className="bg-gray-100 text-sm px-3 py-1.5 rounded">
                {tool}
              </span>
            ))}
          </div>

          <p className="text-xs text-gray-500 mb-2.5">Featured projects</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {projects.map((p) => (
              <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="border border-gray-200 rounded-lg p-3.5 hover:border-gray-300 block">
                <p className="text-sm font-medium mb-1">{p.title}</p>
                <p className="text-xs text-gray-500">{p.stack}</p>
              </a>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-5 flex gap-2.5">
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm border border-gray-300 rounded px-3.5 py-1.5 hover:bg-gray-50">
              GitHub
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm border border-gray-300 rounded px-3.5 py-1.5 hover:bg-gray-50">
              LinkedIn
            </a>
            <a href="mailto:you@example.com" className="flex items-center gap-1.5 text-sm border border-gray-300 rounded px-3.5 py-1.5 hover:bg-gray-50">
              Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutMe;