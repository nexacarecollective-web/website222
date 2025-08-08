import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-gray-100 p-4 flex justify-between items-center">
      <div className="text-xl font-bold">Nexacare</div>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  )
}