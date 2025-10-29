import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Laptop, Rocket } from 'lucide-react'

function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Hero Section */}
      <main className="container mx-auto px-6">
        <div className="text-center max-w-5xl mx-auto py-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Your Catchy Headline Here
          </h2>
          <p className="text-xl text-slate-300 mb-16 max-w-3xl mx-auto">
            A compelling subtitle that describes what you do and how you help your customers
          </p>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <ServiceCard
              title="Service One"
              description="Brief description of your first service offering and its key benefits"
              icon={<TrendingUp className="w-12 h-12" />}
              link="/service-one"
            />
            <ServiceCard
              title="Service Two"
              description="Brief description of your second service offering and its key benefits"
              icon={<Laptop className="w-12 h-12" />}
              link="/service-two"
            />
            <ServiceCard
              title="Service Three"
              description="Brief description of your third service offering and its key benefits"
              icon={<Rocket className="w-12 h-12" />}
              link="/service-three"
            />
          </div>

          {/* Contact Form */}
          {isContactOpen && (
            <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-slate-700 shadow-2xl max-w-2xl mx-auto">
              <h3 className="text-3xl font-bold mb-3">Get In Touch</h3>
              <p className="text-slate-300 mb-6">
                Ready to get started? Let's talk about your project.
              </p>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 text-white placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all"
                />
                <textarea
                  placeholder="Tell us about your needs"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-slate-900/50 text-white placeholder-slate-400 border border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
                >
                  Send Message
                </button>
              </form>
            </div>
          )}

          <button
            onClick={() => setIsContactOpen(!isContactOpen)}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
          >
            {isContactOpen ? 'Close Form' : 'Contact Us'}
          </button>
        </div>
      </main>
    </div>
  )
}

// Service Card Component
function ServiceCard({
  title,
  description,
  icon,
  link
}: {
  title: string
  description: string
  icon: React.ReactNode
  link: string
}) {
  return (
    <Link to={link}>
      <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-slate-700 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group text-center cursor-pointer h-full">
        <div className="flex justify-center text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-slate-300 leading-relaxed">{description}</p>
      </div>
    </Link>
  )
}

export default Home
