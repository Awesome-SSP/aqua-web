import { motion } from "motion/react";
import { Waves, FileText, Download, Calendar, TrendingUp, BarChart3, PieChart, Activity } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PageType } from "../App";

interface ReportsPageProps {
  onNavigate: (page: PageType) => void;
}

export function ReportsPage({ onNavigate }: ReportsPageProps) {
  const reportCategories = [
    {
      icon: BarChart3,
      title: "Carbon Sequestration Reports",
      description: "Detailed analysis of carbon capture and storage in marine ecosystems",
      count: 42,
      color: "blue"
    },
    {
      icon: Activity,
      title: "Ecosystem Health Monitoring",
      description: "Comprehensive health assessments of blue carbon habitats",
      count: 38,
      color: "green"
    },
    {
      icon: PieChart,
      title: "Impact Assessment Studies",
      description: "Environmental and social impact evaluations of conservation projects",
      count: 26,
      color: "purple"
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description: "Quantitative analysis of project performance and outcomes",
      count: 31,
      color: "orange"
    }
  ];

  const featuredReports = [
    {
      title: "Global Blue Carbon Monitoring Report 2024",
      description: "Comprehensive analysis of ocean carbon sequestration trends and monitoring technologies worldwide.",
      date: "December 2024",
      type: "Annual Report",
      pages: 156,
      downloads: 2847,
      category: "Global Analysis"
    },
    {
      title: "Mangrove Restoration Impact Assessment",
      description: "Detailed study on the effectiveness of mangrove restoration projects in Southeast Asia.",
      date: "November 2024",
      type: "Research Study",
      pages: 89,
      downloads: 1923,
      category: "Ecosystem Restoration"
    },
    {
      title: "Blockchain Verification Standards for Carbon Credits",
      description: "Technical framework for implementing blockchain-based verification in blue carbon markets.",
      date: "October 2024",
      type: "Technical Guide",
      pages: 67,
      downloads: 1456,
      category: "Technology"
    },
    {
      title: "Seagrass Carbon Storage Potential Study",
      description: "Research on the carbon storage capacity of seagrass meadows and optimization strategies.",
      date: "September 2024",
      type: "Scientific Paper",
      pages: 43,
      downloads: 1234,
      category: "Research"
    },
    {
      title: "Community-Based Conservation Success Stories",
      description: "Case studies highlighting successful community-led blue carbon conservation initiatives.",
      date: "August 2024",
      type: "Case Study",
      pages: 78,
      downloads: 987,
      category: "Community Impact"
    },
    {
      title: "Salt Marsh Monitoring Protocol Guidelines",
      description: "Standardized methodologies for monitoring and measuring salt marsh carbon sequestration.",
      date: "July 2024",
      type: "Protocol Guide",
      pages: 95,
      downloads: 876,
      category: "Methodology"
    }
  ];

  const quickStats = [
    { label: "Total Reports Published", value: "137", trend: "+15 this quarter" },
    { label: "Research Papers", value: "89", trend: "+8 new studies" },
    { label: "Technical Guidelines", value: "23", trend: "+3 updated" },
    { label: "Impact Assessments", value: "25", trend: "+4 completed" }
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
              <button className="text-blue-600 border-b-2 border-blue-600">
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
            src="https://images.unsplash.com/photo-1460472178825-e5240623afd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNlYXJjaCUyMGRhdGElMjBhbmFseXNpc3xlbnwxfHx8fDE3NTc2NDMzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Research data analysis and reports"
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
              Research <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Reports & Studies</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              Access our comprehensive library of blue carbon research, technical reports, and impact assessments. 
              Stay informed with the latest scientific findings and best practices in ocean carbon monitoring.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Button
                size="lg"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Browse All Reports
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 border-2 border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
              >
                Subscribe to Updates
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 mb-1">{stat.label}</div>
                <div className="text-green-600 text-sm">{stat.trend}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Report Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-gray-900 mb-4">Report Categories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our diverse collection of research organized by key focus areas and methodologies.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {reportCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl mb-4">
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg text-gray-900 mb-3">{category.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      {category.count} Reports
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                      View All
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Reports */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl text-gray-900 mb-4">Featured Reports</h2>
            <p className="text-xl text-gray-600">
              Our most impactful and widely-read research publications.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {featuredReports.map((report, index) => (
              <motion.div
                key={report.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <Badge variant="outline" className="border-blue-200 text-blue-600">
                      {report.category}
                    </Badge>
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{report.date}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl text-gray-900 mb-3 leading-tight">{report.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{report.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                    <div className="flex items-center space-x-4">
                      <span>{report.type}</span>
                      <span>•</span>
                      <span>{report.pages} pages</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Download className="w-4 h-4" />
                      <span>{report.downloads.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button 
                      size="sm"
                      className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      View Summary
                    </Button>
                  </div>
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
            <h2 className="text-4xl text-white mb-6">Stay Updated</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Subscribe to our research newsletter and get notified when new reports and studies are published.
            </p>
            <div className="flex items-center justify-center">
              <Button
                size="lg"
                className="px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 font-body"
              >
                Subscribe to Newsletter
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