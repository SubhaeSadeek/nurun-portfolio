
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] bg-base-200 px-5 md:px-16 lg:px-24"
    >
      <div className="hero min-h-[85vh]">
        <div className="hero-content flex-col-reverse lg:flex-row-reverse gap-12 lg:gap-20 w-full">

          {/* Profile Image */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full bg-primary/20 translate-x-3 translate-y-3" />

              <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-base-100 shadow-xl">
                <Image
                  src="/profile.png"
                  alt="Nurun Nabi"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 288px, 384px"
                />
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary font-semibold tracking-widest uppercase mb-4">
              Hello, I&apos;m Nurun Nabi
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Full Stack Web
              <span className="text-primary block">
                Developer
              </span>
            </h1>

            <p className="text-base-content/70 text-lg mt-6 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              I build modern, responsive, and user-friendly
              web applications using React, Next.js, and
              modern frontend technologies.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
              <Link
                href="#projects"
                className="btn btn-primary rounded-full px-8"
              >
                View My Work
              </Link>

              <Link
                href="#contact"
                className="btn btn-outline btn-primary rounded-full px-8"
              >
                Contact Me
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start gap-5 mt-10">
              <Link
                href="https://github.com/"
                target="_blank"
                className="link link-hover font-medium"
              >
                GitHub ↗
              </Link>

              <Link
                href="https://linkedin.com/"
                target="_blank"
                className="link link-hover font-medium"
              >
                LinkedIn ↗
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
