
import Link from "next/link";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-5 md:px-16 lg:px-24 bg-base-200"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-primary font-semibold uppercase tracking-widest">
          Get in touch
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mt-3">
          Have a Project in Mind?
        </h2>

        <p className="text-base-content/70 max-w-xl mx-auto mt-6 leading-relaxed">
          I&apos;m always interested in connecting with developers,
          exploring new opportunities, and discussing interesting
          projects. Let&apos;s talk!
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <a
            href="mailto:nurun.nabi@outlook.com"
            className="btn btn-primary rounded-full px-8"
          >
            Say Hello ✉
          </a>

          <Link
            href="https://github.com/SubhaeSadeek"
            target="_blank"
            className="btn btn-outline rounded-full px-8"
          >
            GitHub ↗
          </Link>
        </div>

        <div className="divider max-w-xs mx-auto my-10">
          OR
        </div>

        <p className="text-base-content/60">
          Email me at
        </p>

        <a
          href="mailto:nurun.nabi@outlook.com"
          className="link link-primary text-lg font-semibold mt-2 inline-block"
        >
          nurun.nabi&#64;outlook.com
        </a>
      </div>
    </section>
  );
}
