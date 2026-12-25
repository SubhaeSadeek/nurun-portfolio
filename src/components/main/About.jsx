
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="py-24 px-5 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-primary font-semibold uppercase tracking-widest">
            Get to know me
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            About Me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-base-200 rounded-3xl p-8 md:p-12">
            <div className="text-6xl mb-6">👨‍💻</div>
            <h3 className="text-2xl font-bold mb-4">
              Building ideas into reality.
            </h3>
            <p className="text-base-content/70 leading-relaxed">
              I enjoy turning ideas into functional,
              beautiful, and user-friendly web experiences.
              For me, coding is a continuous journey of
              learning, experimenting, and solving problems.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-5">
              Hello, I&apos;m Nurun Nabi!
            </h3>

            <p className="text-base-content/70 leading-8 mb-5">
              I&apos;m a web developer passionate about the
              JavaScript ecosystem, React, and modern web
              technologies.
            </p>

            <p className="text-base-content/70 leading-8 mb-8">
              My journey started with frontend development.
              I&apos;m now expanding my knowledge into backend
              engineering, databases, and full-stack
              application development.
            </p>

            <div className="flex flex-wrap gap-3">
              <span className="badge badge-primary badge-outline p-4">Problem Solving</span>
              <span className="badge badge-primary badge-outline p-4">Continuous Learning</span>
              <span className="badge badge-primary badge-outline p-4">Web Development</span>
            </div>

            <Link
              href="#contact"
              className="btn btn-primary rounded-full mt-8 px-8"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
