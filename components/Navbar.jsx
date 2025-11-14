"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-pink-600">
        MySite
      </Link>

      <ul className="flex space-x-6 text-gray-700">
        <li>
          <Link href="/" className="hover:text-pink-600">Home</Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-pink-600">About</Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-pink-600">Contact</Link>
        </li>
        <li>
          <Link href="/login" className="hover:text-pink-600">Login</Link>
        </li>
        <li>
          <Link href="/products" className="hover:text-pink-600">product</Link>
        </li>
        <li>
          <Link href="/CSR" className="hover:text-pink-600">CSR</Link>
        </li>
        <li>
          <Link href="/SSG" className="hover:text-pink-600">SSG</Link>
        </li>
        <li>
          <Link href="/SSR" className="hover:text-pink-600">SSR</Link>
        </li>
        <li>
          <Link href="/ISR" className="hover:text-pink-600">ISR</Link>
        </li>
      </ul>
    </nav>
  );
}