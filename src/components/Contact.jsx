import { useState } from 'react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })
    const [status, setStatus] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Simulate form submission
        setStatus('sending')

        // In a real app, this would be an API call
        setTimeout(() => {
            // Create mailto link as fallback
            const subject = `Portfolio Contact from ${formData.name}`
            const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
            window.location.href = `mailto:ankitxydv26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

            setStatus('sent')
            setFormData({ name: '', email: '', message: '' })

            setTimeout(() => setStatus(''), 5000)
        }, 1000)
    }

    return (
        <section className="section-padding bg-white" id="contact">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">Get In Touch</h2>
                    <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                    <p className="mt-4 text-secondary">
                        Have a project in mind or want to discuss an opportunity?
                    </p>
                </div>

                <div className="card-base p-8 md:p-12">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label htmlFor="name" className="block text-sm font-semibold text-dark">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 bg-slate-50 focus:bg-white"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="block text-sm font-semibold text-dark">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 bg-slate-50 focus:bg-white"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="block text-sm font-semibold text-dark">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-200 bg-slate-50 focus:bg-white resize-none"
                                placeholder="Hello, I'd like to discuss..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className={`w-full btn-primary justify-center text-lg ${status === 'sending' ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>

                        {status === 'sent' && (
                            <div className="p-4 bg-green-50 text-green-700 rounded-xl text-center font-medium animate-fade-in border border-green-100">
                                Thank you! Your message has been prepared in your email client.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
