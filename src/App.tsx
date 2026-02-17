import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import  Home  from "@/pages/Home"
import { Features } from "@/pages/Features"
import { Contact } from "@/pages/Contact"
import { Pricing } from "@/pages/Pricing"
import { About } from "@/pages/About"
import { GetStarted } from "@/pages/GetStarted"
// 👇 1. ADD THESE IMPORTS
import  Login  from "@/pages/Login"
import  Register  from "@/pages/Register"

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-started" element={<GetStarted />} />
            
            {/* 👇 2. ADD THESE ROUTES */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App