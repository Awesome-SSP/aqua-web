import { useState } from "react";
import { motion } from "motion/react";
import { 
  Waves, Bell, User, Home, CheckCircle, Clock, FileText, Eye, 
  Shield, Search, Calendar, Download, AlertCircle, TrendingUp,
  ChevronDown, MapPin, Award, X
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { PageType } from "../App";

interface VerifierDashboardProps {
  onNavigate: (page: PageType) => void;
}

// Mock data for verification dashboard
const mockSubmissions = [
  {
    id: 1,
    projectName: "Coral Reef Restoration Initiative",
    ngo: "Ocean Conservation Alliance",
    location: "Great Barrier Reef, Australia",
    submissionDate: "2024-01-15",
    status: "pending",
    creditsRequested: 2500,
    documents: ["impact-report.pdf", "certification.pdf", "monitoring-data.xlsx"],
    priority: "high"
  },
  {
    id: 2,
    projectName: "Mangrove Reforestation Project",
    ngo: "Coastal Restoration Foundation",
    location: "Philippines",
    submissionDate: "2024-01-12",
    status: "pending",
    creditsRequested: 1800,
    documents: ["project-proposal.pdf", "environmental-impact.pdf"],
    priority: "medium"
  },
  {
    id: 3,
    projectName: "Seagrass Meadow Protection",
    ngo: "Marine Ecosystem Trust",
    location: "Mediterranean Sea",
    submissionDate: "2024-01-10",
    status: "under-review",
    creditsRequested: 1200,
    documents: ["baseline-study.pdf", "monitoring-plan.pdf"],
    priority: "low"
  }
];

const mockVerificationHistory = [
  {
    id: 1,
    projectName: "Kelp Forest Restoration",
    ngo: "Nordic Ocean Initiative",
    verificationDate: "2024-01-08",
    status: "approved",
    creditsIssued: 3200,
    notes: "All documentation verified. Excellent monitoring data."
  },
  {
    id: 2,
    projectName: "Salt Marsh Conservation",
    ngo: "Coastal Restoration Foundation",
    verificationDate: "2024-01-05",
    status: "rejected",
    creditsIssued: 0,
    notes: "Insufficient baseline data. Requires additional monitoring."
  }
];

export function VerifierDashboard({ onNavigate }: VerifierDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);

  // Calculate stats
  const pendingVerifications = mockSubmissions.filter(s => s.status === "pending").length;
  const totalVerified = mockVerificationHistory.length + 45; // Mock total
  const approvalRate = 78; // Mock percentage

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "pending", label: "Pending Verifications", icon: Clock },
    { id: "history", label: "Verification History", icon: CheckCircle },
    { id: "tools", label: "Verification Tools", icon: Shield },
    { id: "reports", label: "Reports", icon: FileText },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-brand-gradient rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-white mb-2">Welcome, Dr. Sarah Chen</h1>
            <p className="text-blue-100">Verify and approve carbon credit submissions with confidence.</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Pending Verifications</p>
              <p className="text-gray-900">{pendingVerifications}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Verified</p>
              <p className="text-gray-900">{totalVerified}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Approval Rate</p>
              <p className="text-gray-900">{approvalRate}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 card-rounded">
          <h3 className="text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button 
              onClick={() => setActiveTab("pending")}
              className="w-full justify-start bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              <Clock className="h-4 w-4 mr-2" />
              Review Pending Submissions
            </Button>
            <Button 
              onClick={() => setActiveTab("tools")}
              variant="outline" 
              className="w-full justify-start"
            >
              <Shield className="h-4 w-4 mr-2" />
              Open Verification Tools
            </Button>
          </div>
        </Card>

        <Card className="p-6 card-rounded">
          <h3 className="text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {mockSubmissions.slice(0, 2).map((submission) => (
              <div key={submission.id} className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 text-sm">{submission.projectName}</p>
                  <p className="text-gray-500 text-xs">{submission.ngo}</p>
                </div>
                <Badge 
                  variant={submission.status === "pending" ? "secondary" : "default"}
                  className={submission.priority === "high" ? "bg-red-100 text-red-700" : ""}
                >
                  {submission.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderPending = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-gray-900">Pending Verifications</h2>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search submissions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {mockSubmissions.map((submission) => (
          <Card key={submission.id} className="p-6 card-rounded hover-lift transition-smooth">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-gray-900">{submission.projectName}</h3>
                  <Badge 
                    variant={submission.priority === "high" ? "destructive" : 
                            submission.priority === "medium" ? "default" : "secondary"}
                  >
                    {submission.priority} priority
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div>
                    <span className="block text-gray-500">NGO Partner</span>
                    <span>{submission.ngo}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500">Location</span>
                    <span className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {submission.location}
                    </span>
                  </div>
                  <div>
                    <span className="block text-gray-500">Credits Requested</span>
                    <span>{submission.creditsRequested.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500">Submitted</span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(submission.submissionDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <span className="text-gray-500 text-sm">Documents ({submission.documents.length})</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {submission.documents.map((doc, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        <FileText className="h-3 w-3 mr-1" />
                        {doc}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2 ml-6">
                <Button 
                  size="sm"
                  onClick={() => setSelectedSubmission(submission)}
                  className="bg-brand-gradient hover:bg-brand-gradient-hover"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Review
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      <h2 className="text-gray-900">Verification History</h2>
      
      <Card className="card-rounded">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr>
                <th className="text-left p-4 text-gray-600">Project</th>
                <th className="text-left p-4 text-gray-600">NGO</th>
                <th className="text-left p-4 text-gray-600">Date</th>
                <th className="text-left p-4 text-gray-600">Status</th>
                <th className="text-left p-4 text-gray-600">Credits</th>
                <th className="text-left p-4 text-gray-600">Notes</th>
              </tr>
            </thead>
            <tbody>
              {mockVerificationHistory.map((item) => (
                <tr key={item.id} className="border-b last:border-b-0">
                  <td className="p-4">{item.projectName}</td>
                  <td className="p-4">{item.ngo}</td>
                  <td className="p-4">{new Date(item.verificationDate).toLocaleDateString()}</td>
                  <td className="p-4">
                    <Badge 
                      variant={item.status === "approved" ? "default" : "destructive"}
                      className="flex items-center w-fit"
                    >
                      {item.status === "approved" ? (
                        <CheckCircle className="h-3 w-3 mr-1" />
                      ) : (
                        <X className="h-3 w-3 mr-1" />
                      )}
                      {item.status}
                    </Badge>
                  </td>
                  <td className="p-4">{item.creditsIssued.toLocaleString()}</td>
                  <td className="p-4 text-sm text-gray-600 max-w-xs truncate">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderTools = () => (
    <div className="space-y-6">
      <h2 className="text-gray-900">Verification Tools</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <h3 className="text-gray-900 mb-4">Document Analysis</h3>
          <p className="text-gray-600 mb-4">AI-powered document verification and analysis tools.</p>
          <Button className="w-full">
            <Shield className="h-4 w-4 mr-2" />
            Launch Analysis Tool
          </Button>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <h3 className="text-gray-900 mb-4">Data Verification</h3>
          <p className="text-gray-600 mb-4">Cross-reference monitoring data with blockchain records.</p>
          <Button variant="outline" className="w-full">
            <CheckCircle className="h-4 w-4 mr-2" />
            Verify Data
          </Button>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <h3 className="text-gray-900 mb-4">Impact Calculator</h3>
          <p className="text-gray-600 mb-4">Calculate and verify carbon impact measurements.</p>
          <Button variant="outline" className="w-full">
            <TrendingUp className="h-4 w-4 mr-2" />
            Open Calculator
          </Button>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <h3 className="text-gray-900 mb-4">Compliance Checker</h3>
          <p className="text-gray-600 mb-4">Ensure submissions meet all regulatory requirements.</p>
          <Button variant="outline" className="w-full">
            <Award className="h-4 w-4 mr-2" />
            Check Compliance
          </Button>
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
              <div className="flex items-center justify-center w-10 h-10 bg-brand-gradient rounded-lg">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-gray-800 font-header">Blue Carbon MRV</span>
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
                  {pendingVerifications > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {pendingVerifications}
                    </span>
                  )}
                </Button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50">
                    <div className="p-4">
                      <h3 className="text-gray-900 mb-3">Notifications</h3>
                      <div className="space-y-2">
                        <div className="p-3 bg-orange-50 rounded-lg">
                          <p className="text-sm">High priority submission requires review</p>
                          <p className="text-xs text-gray-500">2 hours ago</p>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <p className="text-sm">New verification tools available</p>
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
                    <AvatarFallback className="bg-accent-verifier text-white">SC</AvatarFallback>
                  </Avatar>
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
                {showProfile && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                    <div className="p-2">
                      <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded">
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
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-smooth font-body ${
                    activeTab === item.id
                      ? "bg-accent-verifier text-white"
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
            {activeTab === "pending" && renderPending()}
            {activeTab === "history" && renderHistory()}
            {activeTab === "tools" && renderTools()}
            {activeTab === "reports" && (
              <div className="space-y-6">
                <h2 className="text-gray-900">Verification Reports</h2>
                <Card className="p-6 card-rounded">
                  <p className="text-gray-600">Generate and download verification reports.</p>
                  <Button className="mt-4">
                    <Download className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Submission Review Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-gray-900">Review Submission</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedSubmission(null)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-gray-900 mb-2">{selectedSubmission.projectName}</h3>
                <p className="text-gray-600">{selectedSubmission.ngo} • {selectedSubmission.location}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-gray-500 text-sm">Credits Requested</span>
                  <span className="text-gray-900">{selectedSubmission.creditsRequested.toLocaleString()}</span>
                </div>
                <div>
                  <span className="block text-gray-500 text-sm">Priority</span>
                  <Badge variant={selectedSubmission.priority === "high" ? "destructive" : "default"}>
                    {selectedSubmission.priority}
                  </Badge>
                </div>
              </div>
              
              <div className="flex space-x-4">
                <Button className="bg-green-600 hover:bg-green-700">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Approve
                </Button>
                <Button variant="destructive">
                  <X className="h-4 w-4 mr-2" />
                  Reject
                </Button>
                <Button variant="outline">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Request Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}