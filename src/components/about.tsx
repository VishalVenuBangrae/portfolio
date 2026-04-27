export function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_2fr]">
          {/* Left label column */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#3b82f6]">
              Background
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#fafafa] sm:text-4xl">
              About
            </h2>
          </div>

          {/* Right content column */}
          <div className="space-y-5 text-base leading-relaxed text-[#a1a1aa]">
            <p>
              I&apos;m Vishal, a CS + Data Science student at Georgia State University
              who builds systems where data actually matters. I&apos;m not just
              interested in models or dashboards — I care about the full pipeline:
              how data is collected, processed, and turned into decisions people
              rely on.
            </p>
            <p>
              At Gas South I work with datasets over 20 million rows, building ETL
              pipelines, segmentation systems, and Power BI dashboards that drive
              targeting across 400K+ accounts. I&apos;ve automated workflows that cut
              manual effort by 40% and built models that directly impact revenue
              decisions. Before that, I worked on backend systems at Nauti Crew,
              improving performance and building features used by 50K+ users.
            </p>
            <p>
              I like working on messy problems — slow systems, unclear signals, and
              things that don&apos;t scale yet. Outside of tech I&apos;m usually in the
              gym, swimming, or talking about Formula 1. I&apos;m looking for roles in{" "}
              <span className="text-[#fafafa]">
                software engineering, data engineering, or ML
              </span>{" "}
              where I can build systems that actually get used and make decisions
              better.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
