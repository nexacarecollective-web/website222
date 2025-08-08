import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div>
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <form action="https://formspree.io/f/mwkgrqnn" method="POST" className="mt-4 space-y-4 max-w-md">
          <input type="text" name="name" placeholder="Your Name" required className="border p-2 w-full" />
          <input type="email" name="email" placeholder="Your Email" required className="border p-2 w-full" />
          <textarea name="message" placeholder="Your Message" required className="border p-2 w-full"></textarea>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
        </form>
      </main>
      <Footer />
    </div>
  )
}