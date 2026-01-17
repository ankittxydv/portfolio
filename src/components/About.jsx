const About = () => {
    return (
        <section className="section-padding bg-white" id="about">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">About Me</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                </div>

                <div className="bg-light rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <p className="text-secondary text-lg leading-relaxed mb-8">
                        I am a motivated <span className="font-semibold text-primary">MERN Stack Developer</span> with a passion for building full-stack web applications.
                        I focus on writing clean, maintainable code and solving real-world problems through technology.
                        Currently seeking an internship opportunity to apply my skills and contribute to a professional development team.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-dark">Education</h3>
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <h4 className="font-semibold text-dark">Bachelor of Computer Application</h4>
                                <p className="text-secondary text-sm">Computer Application</p>
                                <p className="text-gray-400 text-sm mt-1">2024 - 2027 (Expected)</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-dark">Career Focus</h3>
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <ul className="space-y-2 text-secondary text-sm">
                                    <li className="flex items-center">
                                        <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                                        Full Stack Development
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                                        API Design & Integration
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                                        Database Management
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
