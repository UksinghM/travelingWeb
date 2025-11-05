// src/components/Navbar.jsx
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="https://png.pngtree.com/png-clipart/20230423/original/pngtree-travel-logo-design-template-for-business-and-company-png-image_9077410.png"
              alt="Travio Logo"
              width={50}
              height={50}
              className="rounded-full object-contain"
            />
            <span className="text-xl font-bold text-gray-800 hidden sm:block">
              Travio
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/destinations">Destinations</NavLink>
            <NavLink href="/trip-planner">AI Trip Planner</NavLink>
            <NavLink href="/experiences">Experiences</NavLink>
            <NavLink href="/map">Travel Map</NavLink>
            <NavLink href="/stories">Stories</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </div>

          {/* Signup Button */}
          <div className="flex items-center">
            <Link
              href="/signup"
              className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition hidden md:block"
            >
              Sign Up
            </Link>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

// Reusable Nav Link Component
function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-gray-700 hover:text-blue-600 font-medium transition duration-200"
    >
      {children}
    </Link>
  );
}