import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="text-center">
      {/* Hero Section */}
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg mb-6">
        Explore our About, Services, Portfolio, and Contact pages.
      </p>

      {/* Home Banner Image */}
      <div className="flex justify-center mb-6">
        <Image
          src="/khan.jpg"
          alt="Home Banner"
          width={200}
          height={100}
          className="rounded-lg shadow-lg"
        />
      </div>

      {/* Quick Links */}
      <div className="flex justify-center gap-4 mb-12">
        <Link href="/about" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          About
        </Link>
        <Link href="/services" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Services
        </Link>
        <Link href="/portfolio" className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
          Portfolio
        </Link>
        <Link href="/contact" className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700">
          Contact
        </Link>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
          <h3 className="text-xl font-bold mb-2">Fast Performance</h3>
          <p>Optimized with Next.js for blazing-fast websites.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
          <h3 className="text-xl font-bold mb-2">Modern Design</h3>
          <p>Beautiful, responsive, and mobile-friendly design.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg">
          <h3 className="text-xl font-bold mb-2">Scalable Code</h3>
          <p>Clean architecture with reusable components.</p>
        </div>
      </div>
    </section>
  );
}
