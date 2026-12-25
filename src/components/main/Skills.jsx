
const skillGroups = [
  {
    title: "Frontend Development",
    icon: "🎨",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "daisyUI"],
  },
  {
    title: "Backend Development",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Better Auth"],
  },
  {
    title: "Database & Tools",
    icon: "🗄️",
    skills: ["MongoDB", "PostgreSQL", "Mongoose", "Prisma", "Git", "GitHub"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-5 md:px-16 lg:px-24 bg-base-200">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold uppercase tracking-widest">
            What I work with
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            My Skills
          </h2>
          <p className="text-base-content/60 mt-4">
            Technologies and tools I use to build web applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="card bg-base-100 shadow-sm border border-base-300"
            >
              <div className="card-body">
                <div className="text-4xl mb-3">{group.icon}</div>

                <h3 className="card-title text-xl mb-4">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="badge badge-outline badge-primary p-3"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
