import { useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    // Creating code-based smooth scrolling references
    const heroRef = useRef(null)
    const aboutRef = useRef(null)
    const skillsRef = useRef(null)
    const projectsRef = useRef(null)
    const experienceRef = useRef(null)
    const contactRef = useRef(null)

    const scrollToSection = (elementRef) => {
        window.scrollTo({
            top: elementRef.current.offsetTop - 80,
            behavior: 'smooth',
        })
    }

    return (
        <div className="min-h-screen bg-white">
            <Navbar
                scrollToSection={scrollToSection}
                refs={{ heroRef, aboutRef, skillsRef, projectsRef, experienceRef, contactRef }}
            />
            <div ref={heroRef}><Hero scrollToSection={scrollToSection} projectsRef={projectsRef} /></div>
            <div ref={aboutRef}><About /></div>
            <div ref={skillsRef}><Skills /></div>
            <div ref={projectsRef}><Projects /></div>
            <div ref={experienceRef}><Experience /></div>
            <div ref={contactRef}><Contact /></div>
            <Footer />
        </div>
    )
}

export default App
