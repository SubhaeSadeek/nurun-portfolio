
const journey = [
  {
    period: "The Beginning",
    title: "Frontend Development",
    description:
      "Started learning HTML, CSS, JavaScript, and building interactive interfaces with React.",
  },
  {
    period: "Expanding Horizons",
    title: "MERN Stack Development",
    description:
      "Explored Node.js, Express.js, MongoDB, REST APIs, authentication, and full-stack application development.",
  },
  {
    period: "Currently",
    title: "Modern Full-Stack Engineering",
    description:
      "Deepening my knowledge of TypeScript, Next.js, PostgreSQL, Prisma, and backend architecture.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="py-24 px-5 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold uppercase tracking-widest">
            My development path
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            My Journey
          </h2>
        </div>

        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
          {journey.map((item, index) => (
            <li key={item.title}>
              {index !== 0 && <hr className="bg-primary" />}

              <div className="timeline-middle">
                <div className="w-4 h-4 bg-primary rounded-full" />
              </div>

              <div
                className={`timeline-box mb-10 ${
                  index % 2 === 0
                    ? "timeline-start md:text-end"
                    : "timeline-end"
                }`}
              >
                <p className="text-primary text-sm font-semibold">
                  {item.period}
                </p>

                <h3 className="font-bold text-xl mt-2">
                  {item.title}
                </h3>

                <p className="text-base-content/70 leading-relaxed mt-3">
                  {item.description}
                </p>
              </div>

              <hr className="bg-primary" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
