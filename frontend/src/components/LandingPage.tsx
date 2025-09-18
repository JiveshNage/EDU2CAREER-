import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Award, Users, BookOpen, TrendingUp, Menu, X } from 'lucide-react';
import { AnimatedFeatureCard } from './AnimatedFeatureCard';

export function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    { icon: <GraduationCap className="w-8 h-8" />, title: "Personalized Career Guidance", description: "Interest + Aptitude quiz based on RIASEC model for tailored career recommendations" },
    { icon: <MapPin className="w-8 h-8" />, title: "142 J&K Government Colleges", description: "Complete directory with location, courses, NAAC ratings, and contact details" },
    { icon: <Award className="w-8 h-8" />, title: "Scholarship Checker", description: "PMSSS, NSP & J&K state schemes with auto-eligibility verification" },
    { icon: <Users className="w-8 h-8" />, title: "AI Career Chatbot", description: "Get instant answers to career questions in English, Hindi & Urdu" },
    { icon: <BookOpen className="w-8 h-8" />, title: "Application Tracker", description: "Apply to colleges with auto-filled forms and track your status" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "Resume Builder", description: "Auto-generate professional resume PDFs from your profile" }
  ];

  const stats = [
    { number: "142", label: "Government Colleges" },
    { number: "50+", label: "Career Paths" },
    { number: "25+", label: "Scholarship Schemes" },
    { number: "100%", label: "Free for Students" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-400 opacity-20 blur-[100px]"></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">Edu2Career J&K</h1>
              </motion.div>
            </Link>
            
            <div className="hidden md:flex items-center space-x-2">
              <Link to="/auth" className="px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">Login</Link>
              <Link to="/auth" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20 font-medium">Get Started Free</Link>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(true)} className="p-2 rounded-md text-gray-600 hover:text-blue-600">
                <Menu />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 bg-white p-6 md:hidden"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Menu</h2>
              <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-md text-gray-600 hover:text-blue-600">
                <X />
              </button>
            </div>
            <div className="flex flex-col space-y-4">
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="px-6 py-3 text-center text-lg font-medium text-gray-600 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors">Login</Link>
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="px-6 py-3 text-center text-lg font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md">Get Started Free</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Your <span className="text-blue-600">Career Journey</span> Begins Here
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-10 max-w-3xl mx-auto">
              One-stop personalized career & education advisor for students in Jammu & Kashmir. Discover your path, find the right college, and unlock your potential.
            </p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/auth" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 transform hover:scale-105">Start Your Journey</Link>
              <button className="w-full sm:w-auto px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors">Watch Demo</button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Remaining sections are identical to the previous version... */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.5 }} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">Everything You Need for Your Career</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">From career discovery to college applications, we've got you covered with AI-powered tools and comprehensive resources.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => <AnimatedFeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} index={index} />)}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Discover Your Perfect Career Path?</h2>
            <p className="text-lg md:text-xl mb-8 text-blue-100">Join thousands of J&K students who have already found their direction with Edu2Career J&K</p>
            <Link to="/auth" className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg transform hover:scale-105">Start Free Today</Link>
          </motion.div>
        </div>
      </section>
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4"><div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center"><GraduationCap className="w-5 h-5 text-white" /></div><span className="text-lg font-semibold">Edu2Career J&K</span></div>
              <p className="text-gray-400">Empowering students in Jammu & Kashmir with personalized career guidance and educational resources.</p>
            </div>
            <div><h4 className="text-lg font-semibold mb-4">Quick Links</h4><ul className="space-y-2 text-gray-400"><li><Link to="/auth" className="hover:text-white transition-colors">Get Started</Link></li><li><a href="#" className="hover:text-white transition-colors">About Us</a></li><li><a href="#" className="hover:text-white transition-colors">Contact</a></li></ul></div>
            <div><h4 className="text-lg font-semibold mb-4">Features</h4><ul className="space-y-2 text-gray-400"><li>Career Quiz</li><li>College Locator</li><li>Scholarship Checker</li><li>AI Chatbot</li></ul></div>
            <div><h4 className="text-lg font-semibold mb-4">Support</h4><ul className="space-y-2 text-gray-400"><li>Help Center</li><li>Privacy Policy</li><li>Terms of Service</li><li>Feedback</li></ul></div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"><p>&copy; 2024 Edu2Career J&K. Made with ❤️ for J&K students.</p></div>
        </div>
      </footer>
    </div>
  );
}
