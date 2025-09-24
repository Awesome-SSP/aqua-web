import { useState } from "react";
import { motion } from "motion/react";
import { 
  Waves, Bell, User, Home, ShoppingCart, History, FileText, Settings, 
  Search, Filter, Download, Award, TreePine, Globe2, TrendingUp,
  ChevronDown, MapPin, Calendar, CheckCircle, Clock
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { PageType } from "../App";

interface BuyerDashboardProps {
  onNavigate: (page: PageType) => void;
}

// Mock data for the dashboard
const mockProjects = [
  {
    id: 1,
    name: "Mangrove Restoration Project",
    location: "Philippines",
    ngo: "Ocean Conservation Alliance",
    creditsAvailable: 1250,
    pricePerCredit: 45,
    type: "Mangrove",
    description: "Restoring coastal mangrove forests to protect communities and sequester carbon."
  },
  {
    id: 2,
    name: "Seagrass Meadow Protection",
    location: "Australia",
    ngo: "Marine Ecosystem Trust",
    creditsAvailable: 890,
    pricePerCredit: 38,
    type: "Seagrass",
    description: "Protecting critical seagrass habitats in the Great Barrier Reef region."
  },
  {
    id: 3,
    name: "Salt Marsh Conservation",
    location: "United States",
    ngo: "Coastal Restoration Foundation",
    creditsAvailable: 2100,
    pricePerCredit: 42,
    type: "Salt Marsh",
    description: "Preserving and expanding salt marsh ecosystems along the Atlantic coast."
  },
  {
    id: 4,
    name: "Kelp Forest Recovery",
    location: "Norway",
    ngo: "Nordic Ocean Initiative",
    creditsAvailable: 650,
    pricePerCredit: 52,
    type: "Kelp Forest",
    description: "Restoring kelp forests to enhance marine biodiversity and carbon storage."
  }
];

const mockPurchases = [
  {
    id: 1,
    projectName: "Mangrove Restoration Project",
    credits: 100,
    date: "2024-01-15",
    status: "Completed",
    amount: 4500
  },
  {
    id: 2,
    projectName: "Seagrass Meadow Protection",
    credits: 250,
    date: "2024-01-10",
    status: "Completed",
    amount: 9500
  },
  {
    id: 3,
    projectName: "Salt Marsh Conservation",
    credits: 75,
    date: "2024-01-08",
    status: "Pending",
    amount: 3150
  }
];

export function BuyerDashboard({ onNavigate }: BuyerDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Calculate summary statistics
  const totalCredits = mockPurchases.reduce((sum, purchase) => sum + purchase.credits, 0);
  const totalCO2Offset = (totalCredits * 2.3).toFixed(1); // Assuming 2.3 tons CO2 per credit
  const projectsSupported = mockPurchases.length;

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "marketplace", label: "Marketplace", icon: ShoppingCart },
    { id: "purchases", label: "Purchases", icon: History },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const filteredProjects = mockProjects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.ngo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
        <h1 className="text-white mb-2">Welcome, EcoTech Solutions</h1>
        <p className="text-blue-100">Offset your carbon footprint by supporting verified NGO projects.</p>
      </div>

      {/* Carbon Offset Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Credits Purchased</p>
              <p className="text-gray-900">{totalCredits}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">CO₂ Offset</p>
              <p className="text-gray-900">{totalCO2Offset} tons</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <TreePine className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Projects Supported</p>
              <p className="text-gray-900">{projectsSupported}</p>
            </div>
            <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
              <Globe2 className="h-6 w-6 text-teal-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button 
              onClick={() => setActiveTab("marketplace")}
              className="w-full justify-start bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Browse Marketplace
            </Button>
            <Button 
              onClick={() => setActiveTab("reports")}
              variant="outline" 
              className="w-full justify-start"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Report
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {mockPurchases.slice(0, 2).map((purchase) => (
              <div key={purchase.id} className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 text-sm">{purchase.credits} credits</p>
                  <p className="text-gray-500 text-xs">{purchase.projectName}</p>
                </div>
                <Badge variant={purchase.status === "Completed" ? "default" : "secondary"}>
                  {purchase.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderMarketplace = () => (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search projects, locations, or NGOs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Credit Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0-500">0 - 500 credits</SelectItem>
            <SelectItem value="500-1000">500 - 1,000 credits</SelectItem>
            <SelectItem value="1000+">1,000+ credits</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-gray-900 mb-1">{project.name}</h3>
                  <div className="flex items-center text-gray-500 text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {project.location}
                  </div>
                </div>
                <Badge variant="outline">{project.type}</Badge>
              </div>
              
              <p className="text-gray-600 text-sm mb-4">{project.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm">NGO Partner:</span>
                  <span className="text-gray-900 text-sm">{project.ngo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm">Credits Available:</span>
                  <span className="text-gray-900 text-sm">{project.creditsAvailable.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 text-sm">Price per Credit:</span>
                  <span className="text-green-600 text-sm">${project.pricePerCredit}</span>
                </div>
              </div>
              
              <Button className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
                Buy Credits
              </Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderPurchases = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-gray-900">Purchase History</h2>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left p-4 text-gray-600">Project Name</th>
                <th className="text-left p-4 text-gray-600">Credits</th>
                <th className="text-left p-4 text-gray-600">Date</th>
                <th className="text-left p-4 text-gray-600">Amount</th>
                <th className="text-left p-4 text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockPurchases.map((purchase) => (
                <tr key={purchase.id} className="border-b last:border-b-0">
                  <td className="p-4">{purchase.projectName}</td>
                  <td className="p-4">{purchase.credits}</td>
                  <td className="p-4">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(purchase.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4">${purchase.amount.toLocaleString()}</td>
                  <td className="p-4">
                    <Badge 
                      variant={purchase.status === "Completed" ? "default" : "secondary"}
                      className="flex items-center w-fit"
                    >
                      {purchase.status === "Completed" ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <Clock className="h-3 w-3 mr-1" />
                      )}
                      {purchase.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-6">
      <h2 className="text-gray-900">Reports & Certificates</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Impact Reports</h3>
          <p className="text-gray-600 mb-4">Download comprehensive reports of your carbon offset impact.</p>
          <Button className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Download PDF Report
          </Button>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Purchase Certificates</h3>
          <p className="text-gray-600 mb-4">Get verified certificates for all completed purchases.</p>
          <Button variant="outline" className="w-full">
            <Award className="h-4 w-4 mr-2" />
            Download Certificates
          </Button>
        </Card>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-gray-900">Profile & Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Company Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-2">Company Name</label>
              <Input defaultValue="EcoTech Solutions" />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Contact Email</label>
              <Input defaultValue="contact@ecotech.com" />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Industry</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full">Update Information</Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Notification Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-gray-700">New project alerts</label>
              <input type="checkbox" defaultChecked className="rounded" />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-gray-700">Purchase confirmations</label>
              <input type="checkbox" defaultChecked className="rounded" />
            </div>
            <div className="flex items-center justify-between">
              <label className="text-gray-700">Monthly reports</label>
              <input type="checkbox" className="rounded" />
            </div>
            <Button variant="outline" className="w-full">Save Preferences</Button>
          </div>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Top Navigation */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-gray-800">Blue Carbon MRV</span>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("landing")}
              >
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>

              {/* Notifications */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="h-5 w-5" />
                </Button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50">
                    <div className="p-4">
                      <h3 className="text-gray-900 mb-3">Notifications</h3>
                      <div className="space-y-2">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm">New project available: Coral Reef Restoration</p>
                          <p className="text-xs text-gray-500">2 hours ago</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                          <p className="text-sm">Purchase confirmed: 100 credits</p>
                          <p className="text-xs text-gray-500">1 day ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowProfile(!showProfile)}
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>ET</AvatarFallback>
                  </Avatar>
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
                {showProfile && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                    <div className="p-2">
                      <button 
                        onClick={() => setActiveTab("settings")}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
                      >
                        Settings
                      </button>
                      <button 
                        onClick={() => onNavigate("landing")}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === "dashboard" && renderDashboard()}
            {activeTab === "marketplace" && renderMarketplace()}
            {activeTab === "purchases" && renderPurchases()}
            {activeTab === "reports" && renderReports()}
            {activeTab === "settings" && renderSettings()}
          </div>
        </div>
      </div>
    </div>
  );
}