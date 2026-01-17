import { useState, useEffect } from 'react'

const Navbar = ({ scrollToSection, refs }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'Home', ref: 'heroRef' },
        { name: 'About', ref: 'aboutRef' },
        { name: 'Skills', ref: 'skillsRef' },
        { name: 'Projects', ref: 'projectsRef' },
        { name: 'Contact', ref: 'contactRef' },
    ]

    const handleNavClick = (refName) => {
        scrollToSection(refs[refName])
        setIsMenuOpen(false)
    }

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4 shadow-soft' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0 cursor-pointer group" onClick={() => handleNavClick('heroRef')}>
                        <span className="text-2xl font-bold font-heading text-gradient tracking-tight group-hover:opacity-80 transition-opacity">
                            AnkitCodes
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.ref)}
                                className="text-secondary hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-secondary hover:text-primary p-2"
                            aria-label="Toggle menu"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white shadow-lg absolute w-full left-0 top-full">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.ref)}
                                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-secondary hover:text-primary hover:bg-gray-50"
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
