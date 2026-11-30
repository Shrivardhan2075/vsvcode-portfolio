import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Projects } from './components/Projects'
import { Team } from './components/Team'
import { AIProjects, Expectations, ProcessTimeline, SEOSection, TechStack } from './components/Sections'
import { ContactForm } from './components/ContactForm'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Services />
        <Team />
        <TechStack />
        <SEOSection />
        <AIProjects />
        <ProcessTimeline />
        <Expectations />
        <About />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
