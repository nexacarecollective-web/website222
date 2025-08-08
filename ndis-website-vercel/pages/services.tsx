import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Services() {
  return (
    <div>
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-bold">Our Services</h1>
        <ul className="mt-4 list-disc list-inside">
          <li>Support Coordination</li>
          <li>Daily Personal Activities</li>
          <li>Community Participation</li>
          <li>Plan Management</li>
        </ul>
      </main>
      <Footer />
    </div>
  )
}