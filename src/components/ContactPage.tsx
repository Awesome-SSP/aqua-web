import { motion } from "motion/react";
import { Waves, Mail, Phone, MapPin, Clock, Send, MessageCircle, Users, Building } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PageType } from "../App";

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us an email and we'll respond within 24 hours.",
      value: "contact@bluecarbonmrv.org",
      action: "mailto:contact@bluecarbonmrv.org"
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our team during business hours.",
      value: "+1 (555) 123-4567",
      action: "tel:+15551234567"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Our headquarters in the heart of marine research.",
      value: "123 Ocean Drive, Marine City, CA 90210",
      action: "#"
    },
    {
      icon: Clock,
      title: "Office Hours",
      description: "We're available to help during these hours.",
      value: "Mon-Fri: 9AM-6PM PST",
      action: "#"
    }
  ];

  const teams = [
    {
      icon: Users,
      title: "Research & Development",
      description: "Questions about our monitoring technologies and research methodologies.",
      email: "research@bluecarbonmrv.org"
    },
    {
      icon: Building,
      title: "Partnerships & Collaboration",
      description: "Interested in partnerships, joint ventures, or collaboration opportunities.",
      email: "partnerships@bluecarbonmrv.org"
    },
    {
      icon: MessageCircle,
      title: "Technical Support",
      description: "Need help with our platform, data access, or technical issues.",
      email: "support@bluecarbonmrv.org"
    }
  ];

  const offices = [
    {
      city: "San Francisco",
      address: "123 Ocean Drive, Marine City, CA 90210",
      phone: "+1 (555) 123-4567",
      type: "Headquarters"
    },
    {
      city: "Miami",
      address: "456 Coral Reef Blvd, Miami, FL 33101",
      phone: "+1 (555) 234-5678",
      type: "Research Center"
    },
    {
      city: "Vancouver",
      address: "789 Kelp Forest Ave, Vancouver, BC V6B 1A1",
      phone: "+1 (604) 345-6789",
      type: "Operations"
    }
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
              <button 
                onClick={() => onNavigate("about")}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => onNavigate("reports")}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Reports
              </button>
              <button className="text-blue-600 border-b-2 border-blue-600">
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
            src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwdGVhbSUyMG9mZmljZXxlbnwxfHx8fDE3NTc2NDMzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Contact our team"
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
              Get In <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Touch</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              Have questions about blue carbon monitoring? Need technical support? Want to explore partnerships? 
              Our team of experts is here to help you navigate the future of ocean conservation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-2">{info.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{info.description}</p>
                  {info.action.startsWith("#") ? (
                    <p className="text-blue-600">{info.value}</p>
                  ) : (
                    <a href={info.action} className="text-blue-600 hover:text-blue-700 transition-colors">
                      {info.value}
                    </a>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Teams */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <h2 className="text-3xl text-gray-900 mb-6">Send Us a Message</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Enter your first name" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Enter your last name" className="mt-1" />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter your email" className="mt-1" />
                  </div>
                  
                  <div>
                    <Label htmlFor="organization">Organization (Optional)</Label>
                    <Input id="organization" placeholder="Your organization name" className="mt-1" />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="research">Research Collaboration</SelectItem>
                        <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                        <SelectItem value="technical">Technical Support</SelectItem>
                        <SelectItem value="media">Media & Press</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us how we can help you..."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>
                  
                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>

            {/* Specialized Teams */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl text-gray-900 mb-6">Contact Our Teams Directly</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  For specialized inquiries, reach out directly to the team that can best assist you.
                </p>
              </div>

              <div className="space-y-6">
                {teams.map((team, index) => (
                  <motion.div
                    key={team.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="p-6 hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                      <div className="flex items-start space-x-4">
                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex-shrink-0">
                          <team.icon className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg text-gray-900 mb-2">{team.title}</h3>
                          <p className="text-gray-600 text-sm mb-3 leading-relaxed">{team.description}</p>
                          <a 
                            href={`mailto:${team.email}`}
                            className="text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium"
                          >
                            {team.email}
                          </a>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-gray-900 mb-4">Our Global Presence</h2>
            <p className="text-xl text-gray-600">
              Visit us at our offices around the world where our teams work on cutting-edge blue carbon research.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 text-center hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl mx-auto mb-6">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl text-gray-900 mb-2">{office.city}</h3>
                  <div className="text-blue-600 text-sm mb-4">{office.type}</div>
                  <p className="text-gray-600 mb-4">{office.address}</p>
                  <a 
                    href={`tel:${office.phone.replace(/[^\d+]/g, '')}`}
                    className="text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    {office.phone}
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-gray-900 mb-4">Find Our Headquarters</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of marine research and technology innovation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center"
          >
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Interactive map would be integrated here</p>
              <p className="text-gray-500">123 Ocean Drive, Marine City, CA 90210</p>
            </div>
          </motion.div>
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
            <h2 className="text-4xl text-white mb-6">Ready to Start?</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join our platform today and start contributing to ocean conservation through verified blue carbon monitoring.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                size="lg"
                onClick={() => onNavigate("register")}
                className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Get Started Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate("about")}
                className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-all duration-200"
              >
                Learn More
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