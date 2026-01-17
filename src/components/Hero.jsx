import { useRef } from 'react'

const Hero = ({ scrollToSection, projectsRef }) => {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-light pt-20 overflow-hidden">
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-violet-100/40 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }}></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 relative">
                <div className="space-y-6 animate-fade-in-up">
                    <p className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-primary text-sm font-semibold tracking-wide uppercase mb-4">
                        Hi, I'm
                    </p>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-dark tracking-tight leading-tight">
                        Ankit <span className="text-gradient">Yadav</span>
                    </h1>
                    <h2 className="text-2xl md:text-4xl text-secondary font-medium tracking-tight">
                        MERN Stack Developer
                    </h2>
                    <p className="max-w-2xl mx-auto text-secondary text-lg md:text-xl leading-relaxed mt-6">
                        Building scalable web applications with modern technologies.
                        Focused on creating clean, user-friendly experiences.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
                        <button
                            onClick={() => scrollToSection(projectsRef)}
                            className="btn-primary w-full sm:w-auto min-w-[160px]"
                        >
                            View Projects
                        </button>
                        <a
                            href="/resume.pdf"
                            download
                            className="btn-secondary w-full sm:w-auto min-w-[160px]"
                        >
                            Download Resume
                            <svg className="ml-2 -mr-1 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
