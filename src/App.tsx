import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import reactLogo from './assets/react.svg'
import './App.css'
import Home from './pages/Home'
import ServiceOne from './pages/Strategy'
import ServiceTwo from './pages/Technology'
import ServiceThree from './pages/Growth'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Header */}
        <header className="border-b border-slate-700">
          <div className="container mx-auto px-6 py-6">
            <nav className="flex justify-between items-center">
              <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <img src={reactLogo} className="h-12 w-12" alt="Your Company Logo" />
                <h1 className="text-2xl font-bold">Your Company</h1>
              </Link>
              <div className="flex gap-6 items-center">
                <Link to="/service-one" className="text-slate-300 hover:text-white transition-colors">
                  Service One
                </Link>
                <Link to="/service-two" className="text-slate-300 hover:text-white transition-colors">
                  Service Two
                </Link>
                <Link to="/service-three" className="text-slate-300 hover:text-white transition-colors">
                  Service Three
                </Link>
              </div>
            </nav>
          </div>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service-one" element={<ServiceOne />} />
          <Route path="/service-two" element={<ServiceTwo />} />
          <Route path="/service-three" element={<ServiceThree />} />
        </Routes>

        {/* Footer */}
        <footer className="border-t border-slate-800 mt-20">
          <div className="container mx-auto px-6 py-8">
            <p className="text-center text-slate-400 text-sm">
              © 2025 Your Company. Built with React + TypeScript + Vite
            </p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
