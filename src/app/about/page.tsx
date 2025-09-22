export default function AboutPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      <p className="mb-6 text-lg">
        We are a modern web development company providing Next.js solutions with passion and innovation.
      </p>

      {/* Mission */}
      <div className="p-6 bg-blue-100 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
        <p>To deliver high-quality, fast, and scalable web solutions for businesses worldwide.</p>
      </div>

      {/* Team */}
      <h2 className="text-2xl font-semibold mb-4">Meet Our Team</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <li className="p-4 bg-white rounded shadow">CEO – John Doe</li>
        <li className="p-4 bg-white rounded shadow">CTO – Jane Smith</li>
        <li className="p-4 bg-white rounded shadow">Lead Dev – Alex Khan</li>
      </ul>
    </section>
  );
}
