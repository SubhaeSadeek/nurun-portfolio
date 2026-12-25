
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "ChillGamer",
    category: "Web Application",
    description:
      "A gaming-focused web application with an interactive user experience.",
    image: "/projects/chillgamer.png",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    demo: "#",
    github: "#",
  },
  {
    title: "Hikmah Blog",
    category: "Full Stack Application",
    description:
      "A blog platform exploring content publishing and full-stack web development.",
    image: "/projects/hikmah.png",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    demo: "#",
    github: "#",
  },
  {
    title: "Vehicle Rental System",
    category: "Full Stack Application",
    description:
      "A vehicle rental application focused on managing rental-related workflows.",
    image: "/projects/vehicle-rental.png",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    demo: "#",
    github: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-5 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold uppercase tracking-widest">
            My recent work
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Featured Projects
          </h2>
          <p className="text-base-content/60 mt-4">
            Some projects I&apos;ve worked on during my development journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-shadow"
            >
              <figure className="relative h-52 bg-base-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </figure>

              <div className="card-body">
                <p className="text-primary text-sm font-semibold">
                  {project.category}
                </p>

                <h3 className="card-title text-xl">
                  {project.title}
                </h3>

                <p className="text-base-content/70 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="badge badge-outline">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="card-actions mt-5">
                  <Link
                    href={project.demo}
                    className="btn btn-primary btn-sm rounded-full"
                  >
                    Live Demo ↗
                  </Link>

                  <Link
                    href={project.github}
                    className="btn btn-outline btn-sm rounded-full"
                  >
                    GitHub ↗
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
