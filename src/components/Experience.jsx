const Experience = () => {
    const experiences = [
        {
            title: "Self-Directed Learning",
            place: "Online Resources & Documentation",
            period: "2023 - Present",
            description: "Dedicated to mastering full-stack development through rigorous self-study and building practical projects. Focused on understanding core concepts of React, Node.js, and modern web architecture."
        },
        {
            title: "Project Development",
            place: "Personal Portfolio",
            period: "2024 - Present",
            description: "Architected and deployed multiple full-stack applications including an Internship Management System and Expense Tracker. Implemented secure authentication, complex state management, and responsive UI designs."
        },
        {
            title: "Technical Training",
            place: "University Curriculum",
            period: "2023 - Present",
            description: "Building a strong foundation in Computer Science fundamentals including Data Structures, Algorithms, and Database Management Systems."
        }
    ]

    return (
        <section className="section-padding bg-light" id="experience">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Learning Journey</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                    <p className="mt-4 text-secondary">
                        My path of continuous improvement and technical growth.
                    </p>
                </div>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <div key={index} className="card-base card-hover p-8 flex flex-col md:flex-row gap-6 md:gap-10 items-start">
                            <div className="md:w-1/3 flex-shrink-0">
                                <h4 className="font-bold text-dark text-xl tracking-tight">{exp.title}</h4>
                                <p className="text-primary font-medium text-sm mt-2">{exp.place}</p>
                                <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mt-4 uppercase tracking-wide">
                                    {exp.period}
                                </div>
                            </div>
                            <div className="md:w-2/3">
                                <p className="text-secondary text-lg leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
