"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-blue-300 shadow-sm">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Name */}
        <h1 className="text-xl font-bold text-blue-600">Intazar Khan</h1>

        {/* Nav Links */}
        <div className="space-x-6">
          <Link href="/" className="text-gray-700 border-b-2 border-transparent hover:border-blue-500">
            Home
          </Link>
          <Link href="/about" className="text-gray-700 border-b-2 border-transparent hover:border-blue-500">
            About
          </Link>
          <Link href="/services" className="text-gray-700 border-b-2 border-transparent hover:border-blue-500">
            Services
          </Link>
          <Link href="/portfolio" className="text-gray-700 border-b-2 border-transparent hover:border-blue-500">
            Portfolio
          </Link>
          <Link href="/contact" className="text-gray-700 border-b-2 border-transparent hover:border-blue-500">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
