import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  return (
    <div>
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-bold">About Us</h1>
        <p className="mt-4">Nexacare Collective is dedicated to supporting people with disabilities to live life on their terms.</p>
      </main>
      <Footer />
    </div>
  )
}