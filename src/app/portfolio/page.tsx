export default function PortfolioPage() {
  const projects = [
    { title: "E-commerce Store", desc: "Built with Next.js + Tailwind" },
    { title: "Business Landing Page", desc: "Fast and SEO friendly" },
    { title: "Portfolio Website", desc: "Showcasing creative work" },
  ];

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Portfolio</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <div key={i} className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
            <h2 className="text-xl font-bold mb-2">{project.title}</h2>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
