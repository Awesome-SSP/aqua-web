import { motion } from "motion/react";
import { Waves, Shield, Globe, Users, Leaf, Target, Heart, Award } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PageType } from "../App";

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const values = [
    {
      icon: Shield,
      title: "Transparency",
      description: "Complete transparency in all carbon monitoring and verification processes through blockchain technology."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Working with organizations worldwide to protect and restore critical ocean ecosystems."
    },
    {
      icon: Heart,
      title: "Sustainability",
      description: "Committed to long-term environmental sustainability and climate change mitigation."
    }
  ];



  const achievements = [
    { icon: Award, title: "ISO 14064 Certified", description: "International standard for greenhouse gas quantification and reporting" },
    { icon: Target, title: "UN SDG Partner", description: "Contributing to Sustainable Development Goal 14: Life Below Water" },
    { icon: Leaf, title: "Gold Standard Verified", description: "Highest quality carbon credit verification standards" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button
              onClick={() => onNavigate("landing")}
              className="flex items-center space-x-3 group hover:scale-105 transition-transform duration-200"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg group-hover:shadow-lg transition-shadow">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-gray-800 group-hover:text-blue-600 transition-colors">Blue Carbon MRV Portal</span>
            </button>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate("landing")}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Home
              </button>
              <button className="text-blue-600 border-b-2 border-blue-600">
                About
              </button>
              <button 
                onClick={() => onNavigate("reports")}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Reports
              </button>
              <button 
                onClick={() => onNavigate("contact")}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Contact
              </button>
            </nav>

            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => onNavigate("login")}
                className="border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
              >
                Login
              </Button>
              <Button
                onClick={() => onNavigate("register")}
                className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Register
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGNvbnNlcnZhdGlvbnxlbnwxfHx8fDE3NTc2NDMzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Ocean conservation and marine life"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl text-gray-900 mb-6 leading-tight"
            >
              About <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Blue Carbon MRV</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              We are pioneering the future of ocean carbon monitoring through advanced technology, 
              scientific rigor, and blockchain transparency. Our mission is to accelerate blue carbon 
              conservation and provide trusted verification for marine ecosystem restoration.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                To revolutionize blue carbon monitoring and verification through innovative technology, 
                enabling transparent, accurate, and scalable ocean conservation efforts that combat climate change 
                while supporting coastal communities and marine biodiversity.
              </p>
              
              <h3 className="text-2xl text-gray-900 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                A world where ocean ecosystems are fully protected, restored, and recognized for their 
                critical role in climate regulation, with every carbon credit representing verified, 
                measurable impact on marine conservation.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1583212292454-1fe6229603b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5ncm92ZSUyMGZvcmVzdHxlbnwxfHx8fDE3NTc2NDMzMjl8MA&ixlib=rb-4.1.0&q=80&w=600"
                alt="Mangrove forest conservation"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do, from technology development to community partnerships.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl mb-6">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Achievements */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-gray-900 mb-4">Certifications & Recognition</h2>
            <p className="text-xl text-gray-600">
              Recognized by leading organizations for our commitment to environmental excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl mx-auto mb-6">
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-4">{achievement.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{achievement.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl text-white mb-6">Join Our Mission</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Whether you're a researcher, organization, or individual passionate about ocean conservation, 
              there's a place for you in our growing community.
            </p>
            <div className="flex items-center justify-center">
              <Button
                size="lg"
                onClick={() => onNavigate("register")}
                className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 font-body"
              >
                Get Started Today
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg">
                  <Waves className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg">Blue Carbon MRV</span>
              </div>
              <p className="text-gray-400">
                Protecting our oceans through transparent carbon monitoring and verification.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => onNavigate("landing")} className="hover:text-white transition-colors">Dashboard</button></li>
                <li><button onClick={() => onNavigate("reports")} className="hover:text-white transition-colors">Reports</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => onNavigate("about")} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => onNavigate("contact")} className="hover:text-white transition-colors">Contact</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400">
            <p>&copy; 2024 Blue Carbon MRV Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}