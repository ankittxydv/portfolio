const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend",
            skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Redux"]
        },
        {
            title: "Backend",
            skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"]
        },
        {
            title: "Tools & Others",
            skills: ["Git", "GitHub", "Vite", "VS Code", "Postman", "Responsive Design"]
        }
    ]

    return (
        <section className="section-padding bg-light" id="skills">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Technical Skills</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                    <p className="mt-4 text-secondary max-w-2xl mx-auto">
                        My technical toolkit for building robust and scalable applications.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="card-base card-hover p-8 items-stretch flex flex-col hover:border-blue-200 group">
                            <h3 className="text-xl font-bold text-dark mb-6 text-center border-b border-slate-100 pb-4 tracking-tight group-hover:text-primary transition-colors">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {category.skills.map((skill, idx) => (
                                    <span
                                        key={idx}
                                        className="px-4 py-2 bg-white text-secondary text-sm font-medium rounded-lg border border-slate-200 hover:border-blue-200 hover:bg-blue-50 hover:text-primary transition-all duration-300 cursor-default shadow-sm hover:shadow-md hover:-translate-y-0.5"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
