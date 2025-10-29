import { Link } from 'react-router-dom'
import { TrendingUp, ArrowLeft, Target, BarChart3, Lightbulb } from 'lucide-react'

function ServiceOne() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-6 py-12">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center text-blue-400 mb-6">
            <TrendingUp className="w-20 h-20" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Service One</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            A detailed description of your first service offering and how it helps your customers
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-slate-700">
            <Target className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Feature One</h3>
            <p className="text-slate-300">
              Description of the first key feature or benefit of this service
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-slate-700">
            <BarChart3 className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Feature Two</h3>
            <p className="text-slate-300">
              Description of the second key feature or benefit of this service
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-xl border border-slate-700">
            <Lightbulb className="w-12 h-12 text-blue-400 mb-4" />
            <h3 className="text-2xl font-bold mb-3">Feature Three</h3>
            <p className="text-slate-300">
              Description of the third key feature or benefit of this service
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-slate-800/50 backdrop-blur p-12 rounded-xl border border-slate-700">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-slate-300 mb-6">
            Contact us to learn more about how we can help
          </p>
          <Link
            to="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ServiceOne
