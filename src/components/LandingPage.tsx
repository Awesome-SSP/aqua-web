import { useState } from "react";
import { motion } from "motion/react";
import { 
  Waves, Shield, BarChart3, Globe, Users, Leaf, ArrowRight, 
  CheckCircle, Target, TrendingUp, Award, Eye, Lock,
  FileCheck, Zap, Earth, Linkedin, Twitter, Instagram
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PageType } from "../App";

interface LandingPageProps {
  onNavigate: (page: PageType) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const impactStats = [
    { label: "Total Credits Issued", value: "2.4M", icon: Award, color: "from-blue-500 to-blue-600" },
    { label: "NGOs Participating", value: "156", icon: Users, color: "from-green-500 to-green-600" },
    { label: "Total CO₂ Offset", value: "890K tons", icon: Leaf, color: "from-teal-500 to-teal-600" },
    { label: "Transaction Value", value: "₹45.2Cr", icon: TrendingUp, color: "from-indigo-500 to-indigo-600" },
  ];

  const monitoringCards = [
    {
      id: "blockchain",
      icon: Shield,
      title: "Blockchain Verification",
      description: "Secure, transparent, and immutable verification system",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: "monitoring",
      icon: BarChart3,
      title: "Real-time Monitoring",
      description: "Live IoT sensors and satellite data tracking",
      color: "from-green-500 to-green-600"
    },
    {
      id: "impact",
      icon: Globe,
      title: "Global Impact",
      description: "Worldwide carbon offset visualization and analytics",
      color: "from-teal-500 to-teal-600"
    }
  ];

  const workflowSteps = [
    {
      step: 1,
      title: "NGOs Submit Projects",
      description: "Environmental organizations submit verified blue carbon projects with documentation",
      icon: FileCheck,
      color: "from-green-400 to-green-500"
    },
    {
      step: 2,
      title: "Admin & Verifiers Approve",
      description: "Expert verification and approval process ensures project authenticity and impact",
      icon: CheckCircle,
      color: "from-blue-400 to-blue-500"
    },
    {
      step: 3,
      title: "Buyers Purchase Credits",
      description: "Organizations purchase verified credits to offset their carbon footprint sustainably",
      icon: Target,
      color: "from-teal-400 to-teal-500"
    }
  ];

  const renderModal = () => {
    const modalContent = {
      blockchain: {
        title: "Blockchain Verification",
        content: (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-gray-900 mb-4 font-header">Immutable Transparency</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <Lock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-body">Cryptographic Security</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <Eye className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-body">Full Transparency</p>
              </div>
            </div>
            <p className="text-gray-600 font-body">
              Every carbon credit transaction is recorded on an immutable blockchain ledger, 
              ensuring complete transparency and preventing double-counting or fraud.
            </p>
          </div>
        )
      },
      monitoring: {
        title: "Real-time Monitoring",
        content: (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <BarChart3 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-gray-900 mb-4 font-header">Advanced Monitoring Network</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-body">IoT Sensors</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <Globe className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-body">Satellite Data</p>
              </div>
            </div>
            <p className="text-gray-600 font-body">
              Continuous monitoring through advanced IoT sensors and satellite imagery provides 
              real-time data on ocean carbon sequestration and ecosystem health.
            </p>
          </div>
        )
      },
      impact: {
        title: "Global Impact Visualization",
        content: (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-gray-900 mb-4 font-header">Worldwide Impact Tracking</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-teal-50 rounded-xl">
                <Earth className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <p className="text-sm font-body">Global Coverage</p>
              </div>
              <div className="text-center p-4 bg-teal-50 rounded-xl">
                <TrendingUp className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <p className="text-sm font-body">Impact Analytics</p>
              </div>
            </div>
            <p className="text-gray-600 font-body">
              Interactive world map visualization showing real-time carbon offset impact, 
              project locations, and cumulative environmental benefits across the globe.
            </p>
          </div>
        )
      }
    };

    return (
      <Dialog open={!!activeModal} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-header">
              {activeModal && modalContent[activeModal as keyof typeof modalContent]?.title}
            </DialogTitle>
          </DialogHeader>
          {activeModal && modalContent[activeModal as keyof typeof modalContent]?.content}
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-brand-gradient rounded-lg">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-gray-800 font-header">Blue Carbon MRV Portal</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate("about")}
                className="text-gray-600 hover:text-gray-900 transition-colors font-body"
              >
                About
              </button>
              <button 
                onClick={() => onNavigate("reports")}
                className="text-gray-600 hover:text-gray-900 transition-colors font-body"
              >
                Reports
              </button>
              <button 
                onClick={() => onNavigate("contact")}
                className="text-gray-600 hover:text-gray-900 transition-colors font-body"
              >
                Contact
              </button>
            </nav>

            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => onNavigate("login")}
                className="border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-smooth"
              >
                Login
              </Button>
              <Button
                onClick={() => onNavigate("register")}
                className="bg-brand-gradient hover:bg-brand-gradient-hover text-white transition-smooth"
              >
                Register
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-green-500 pt-16">
        {/* Background Image */}
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1710884312730-25dab1810bf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwYmx1ZSUyMGdyZWVuJTIwZ3JhZGllbnR8ZW58MXx8fHwxNzU4MDc0NDg1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Ocean waves blue green gradient"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        {/* Wave Patterns */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="wave-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M0,10 Q5,0 10,10 T20,10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wave-pattern)" />
          </svg>
        </div>

        {/* Floating Eco Icons */}
        <div className="absolute inset-0 overflow-hidden">
          {[Leaf, Globe, Waves].map((Icon, index) => (
            <motion.div
              key={index}
              className="absolute text-white/10"
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: Math.random() * window.innerHeight,
                rotate: 0 
              }}
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 360],
              }}
              transition={{ 
                duration: 10 + index * 2, 
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                left: `${20 + index * 30}%`,
                top: `${20 + index * 20}%`
              }}
            >
              <Icon className="w-16 h-16" />
            </motion.div>
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <h1 className="text-white mb-6 font-header leading-tight">
                Blue Carbon MRV Portal
              </h1>
              
              <p className="text-2xl text-blue-100 mb-8 font-header font-medium">
                Secure | Transparent | Verified Carbon Credits
              </p>

              <p className="text-xl text-blue-100 mb-12 leading-relaxed font-body">
                A trusted platform for monitoring, reporting, and verifying carbon reduction projects. 
                Powered by blockchain, designed for transparency.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  onClick={() => onNavigate("login")}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white shadow-xl hover:shadow-2xl transition-smooth hover-scale text-lg"
                >
                  Login
                </Button>
                <Button
                  size="lg"
                  onClick={() => onNavigate("register")}
                  className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white shadow-xl hover:shadow-2xl transition-smooth hover-scale text-lg"
                >
                  Register
                </Button>
              </div>

              <button
                onClick={() => onNavigate("info-cards")}
                className="text-blue-100 hover:text-white transition-colors font-body flex items-center group"
              >
                Explore Public Info
                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Right: 3D Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGJsb2NrY2hhaW4lMjB0ZWNobm9sb2d5JTIwM2R8ZW58MXx8fHwxNzU4MDc0NDkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Ocean blockchain technology 3D visualization"
                  className="w-full h-auto rounded-2xl shadow-3xl"
                />
              </div>
              {/* Floating elements around the image */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-gray-900 mb-6 font-header">
                Revolutionizing Ocean Conservation
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed font-body">
                A trusted platform for monitoring, reporting, and verifying carbon reduction projects. 
                Powered by blockchain, designed for transparency.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed font-body">
                Our advanced platform combines cutting-edge blockchain technology with real-time environmental 
                monitoring to create the world's most transparent and reliable carbon credit marketplace. 
                We're building a sustainable future through verified ocean conservation projects.
              </p>
              <Button
                onClick={() => onNavigate("about")}
                className="bg-brand-gradient hover:bg-brand-gradient-hover text-white transition-smooth"
              >
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1691250203539-bce8615d5652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMHJlbmV3YWJsZSUyMGVuZXJneSUyMHBsYW50cyUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc1ODA3NDQ4OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Earth renewable energy plants sustainability"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/10 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advanced Ocean Carbon Monitoring */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gray-900 mb-4 font-header">
              Advanced Ocean Carbon Monitoring
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-body">
              Our technology ensures accuracy, trust, and impact.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {monitoringCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card 
                  className="p-8 h-full bg-white hover:shadow-xl transition-smooth hover-lift cursor-pointer card-rounded group"
                  onClick={() => setActiveModal(card.id)}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${card.color} rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-4 font-header">{card.title}</h3>
                  <p className="text-gray-600 mb-4 font-body">{card.description}</p>
                  <div className="flex items-center text-blue-600 font-body group-hover:text-blue-700 transition-colors">
                    <span className="text-sm">Click to explore</span>
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gray-900 mb-4 font-header">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-body">
              Simple, transparent process from project submission to carbon credit purchase
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card className="p-8 h-full bg-white border-2 border-gray-100 hover:border-blue-200 transition-smooth card-rounded text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-full mx-auto mb-6 flex items-center justify-center text-white font-header text-xl`}>
                    {step.step}
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-br ${step.color} rounded-xl mx-auto mb-4 flex items-center justify-center`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-gray-900 mb-4 font-header">{step.title}</h3>
                  <p className="text-gray-600 font-body">{step.description}</p>
                </Card>
                
                {/* Arrow between steps */}
                {index < workflowSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Showcase */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-gray-900 mb-4 font-header">Our Global Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-body">
              Real-time statistics showcasing the power of verified carbon credits
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 text-center bg-white hover:shadow-lg transition-smooth hover-lift card-rounded">
                  <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl mx-auto mb-4 flex items-center justify-center`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-gray-900 mb-2 font-header">{stat.value}</div>
                  <div className="text-gray-600 font-body text-sm">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 bg-brand-gradient relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern id="cta-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-pattern)" />
          </svg>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-6 font-header">
              Join us in building a transparent, sustainable future.
            </h2>
            <p className="text-xl text-blue-100 mb-12 leading-relaxed font-body max-w-3xl mx-auto">
              Whether you're an NGO with ocean conservation projects, a company looking to offset your carbon footprint, 
              or a verifier ensuring project quality - start your journey with us today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                size="lg"
                onClick={() => onNavigate("register")}
                className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-smooth hover-scale text-lg"
              >
                Register Now
              </Button>
              <Button
                size="lg"
                onClick={() => onNavigate("login")}
                className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-smooth text-lg"
              >
                Login
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-brand-gradient rounded-lg">
                  <Waves className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-header">Blue Carbon MRV</span>
              </div>
              <p className="text-gray-400 mb-4 font-body">
                Blue Carbon MRV Portal – Verified for a Greener Tomorrow.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="mb-4 font-header">Platform</h4>
              <ul className="space-y-2 text-gray-400 font-body">
                <li><button onClick={() => onNavigate("login")} className="hover:text-white transition-colors">Dashboard</button></li>
                <li><button onClick={() => onNavigate("reports")} className="hover:text-white transition-colors">Reports</button></li>
                <li><button onClick={() => onNavigate("info-cards")} className="hover:text-white transition-colors">Features</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4 font-header">Company</h4>
              <ul className="space-y-2 text-gray-400 font-body">
                <li><button onClick={() => onNavigate("about")} className="hover:text-white transition-colors">About</button></li>
                <li><button onClick={() => onNavigate("contact")} className="hover:text-white transition-colors">Contact</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4 font-header">Resources</h4>
              <ul className="space-y-2 text-gray-400 font-body">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 font-body">
            <p>&copy; 2024 Blue Carbon MRV Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {renderModal()}
    </div>
  );
}