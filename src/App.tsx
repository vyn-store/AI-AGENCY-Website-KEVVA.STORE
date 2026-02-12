import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Industries from './components/Industries'
import AudioDemo from './components/AudioDemo'
import DemoConversation from './components/DemoConversation'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white antialiased">
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <Industries />
      <AudioDemo />
      <DemoConversation />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}
