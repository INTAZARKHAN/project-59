export default function ServicesPage() {
  const services = [
    { title: "Web Development", desc: "Custom websites built with Next.js." },
    { title: "UI/UX Design", desc: "User-friendly and modern designs." },
    { title: "SEO Optimization", desc: "Boost your website ranking." },
    { title: "Branding", desc: "Unique identity for your business." },
  ];

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div key={index} className="p-6 bg-white rounded-lg shadow hover:shadow-xl">
            <h2 className="text-xl font-bold mb-2">{service.title}</h2>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
