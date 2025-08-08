import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Nexacare Collective | NDIS Provider</title>
      </Head>
      <Navbar />
      <main className="p-6">
        <h1 className="text-4xl font-bold">Welcome to Nexacare Collective</h1>
        <p className="mt-4">Your trusted NDIS provider offering personalised care and support services.</p>
      </main>
      <Footer />
    </div>
  )
}