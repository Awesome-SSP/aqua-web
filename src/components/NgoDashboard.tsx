import { useState } from "react";
import { motion } from "motion/react";
import {
  Waves, Bell, User, ChevronDown, Home, Upload, CheckSquare, BarChart3,
  Settings, LogOut, Search, Filter, Calendar, Award, TrendingUp,
  CheckCircle, XCircle, AlertTriangle, Download, Plus, Eye, MapPin
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ProjectSubmissionForm } from "./ProjectSubmissionForm";
import { Project, ProjectSubmissionData } from "../types/project";
import { PageType } from "../App";

interface NgoDashboardProps {
  onNavigate: (page: PageType) => void;
}

export function NgoDashboard({ onNavigate }: NgoDashboardProps) {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);

  // Mock NGO data
  const ngoInfo = {
    name: "Ocean Conservation Alliance",
    email: "contact@oceanalliance.org",
    registrationId: "NGO-2023-OCA-001"
  };

  // Mock projects data
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "PROJ-001",
      ngoId: "NGO-001",
      ngoName: ngoInfo.name,
      ngoEmail: ngoInfo.email,
      ngoRegistrationId: ngoInfo.registrationId,
      title: "Mangrove Restoration Phase 1",
      category: "Mangrove Restoration",
      description: "Large-scale mangrove restoration project covering 500 hectares of degraded coastal areas.",
      location: {
        latitude: 19.0760,
        longitude: 72.8777,
        country: "India",
        state: "Maharashtra",
        district: "Mumbai",
        pincode: "400001",
        landmark: "Near Marine Drive",
        detectionMethod: "gps"
      },
      files: [],
      status: "approved",
      submittedAt: new Date("2024-01-15"),
      reviewedAt: new Date("2024-01-20"),
      creditsRequested: 2500,
      creditsIssued: 2500,
      verifierComments: "Excellent documentation and clear environmental impact."
    },
    {
      id: "PROJ-002", 
      ngoId: "NGO-001",
      ngoName: ngoInfo.name,
      ngoEmail: ngoInfo.email,
      ngoRegistrationId: ngoInfo.registrationId,
      title: "Coral Reef Protection Initiative",
      category: "Coral Reef Protection",
      description: "Community-based coral reef conservation program with local fishermen participation.",
      location: {
        latitude: 15.2993,
        longitude: 74.1240,
        country: "India",
        state: "Goa",
        district: "North Goa",
        pincode: "403001",
        landmark: "Anjuna Beach Area",
        detectionMethod: "map"
      },
      files: [],
      status: "pending",
      submittedAt: new Date("2024-01-25"),
      creditsRequested: 1800
    },
    {
      id: "PROJ-003",
      ngoId: "NGO-001", 
      ngoName: ngoInfo.name,
      ngoEmail: ngoInfo.email,
      ngoRegistrationId: ngoInfo.registrationId,
      title: "Seagrass Meadow Restoration",
      category: "Seagrass Conservation",
      description: "Restoration of degraded seagrass beds to enhance carbon sequestration.",
      location: {
        latitude: 11.2588,
        longitude: 75.7804,
        country: "India",
        state: "Kerala",
        district: "Kozhikode",
        pincode: "673001",
        landmark: "Kozhikode Beach",
        detectionMethod: "manual"
      },
      files: [],
      status: "rejected",
      submittedAt: new Date("2024-01-10"),
      reviewedAt: new Date("2024-01-18"),
      creditsRequested: 1200,
      verifierComments: "Insufficient baseline data. Please provide detailed pre-restoration assessment."
    }
  ]);

  const menuItems = [
    { id: "dashboard", icon: Home, label: "Dashboard" },
    { id: "projects", icon: CheckSquare, label: "My Projects" },
    { id: "reports", icon: BarChart3, label: "Reports" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  const notifications = [
    {
      id: 1,
      type: "approved",
      message: "Your project 'Mangrove Restoration Phase 1' has been approved with 2,500 credits.",
      timestamp: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "pending",
      message: "Your project 'Coral Reef Protection Initiative' is under review.",
      timestamp: "1 day ago",
      read: false,
    },
    {
      id: 3,
      type: "rejected",
      message: "Your project 'Seagrass Meadow Restoration' requires additional documentation.",
      timestamp: "1 week ago",
      read: true,
    }
  ];

  const handleProjectSubmit = (data: ProjectSubmissionData) => {
    const newProject: Project = {
      id: `PROJ-${String(projects.length + 1).padStart(3, '0')}`,
      ngoId: "NGO-001",
      ngoName: ngoInfo.name,
      ngoEmail: ngoInfo.email,  
      ngoRegistrationId: ngoInfo.registrationId,
      title: data.title,
      category: data.category,
      description: data.description,
      location: data.location,
      files: data.files.map((file, index) => ({
        id: `FILE-${Date.now()}-${index}`,
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file),
        uploadedAt: new Date()
      })),
      status: "pending",
      submittedAt: new Date(),
      creditsRequested: data.creditsRequested
    };

    setProjects(prev => [newProject, ...prev]);
    setShowSubmissionForm(false);
    setActiveSection("projects");
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'pending': return 'bg-orange-100 text-orange-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Ocean Cleanup': return '🌊';
      case 'Afforestation': return '🌳';
      case 'Renewable Energy': return '⚡';
      case 'Mangrove Restoration': return '🌿';
      case 'Seagrass Conservation': return '🌱';
      case 'Coral Reef Protection': return '🪸';
      default: return '🌍';
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    totalProjects: projects.length,
    pendingProjects: projects.filter(p => p.status === 'pending').length,
    approvedProjects: projects.filter(p => p.status === 'approved').length,
    totalCredits: projects.filter(p => p.status === 'approved').reduce((sum, p) => sum + (p.creditsIssued || 0), 0)
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  if (showSubmissionForm) {
    return (
      <ProjectSubmissionForm
        onSubmit={handleProjectSubmit}
        onCancel={() => setShowSubmissionForm(false)}
      />
    );
  }

  const renderMainContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-brand-gradient rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-white mb-2 font-header">Welcome back, {ngoInfo.name}</h1>
                  <p className="text-blue-100 font-body">
                    {stats.pendingProjects > 0 
                      ? `You have ${stats.pendingProjects} project${stats.pendingProjects > 1 ? 's' : ''} pending review.`
                      : "All your projects are up to date!"
                    }
                  </p>
                </div>
                <Button
                  onClick={() => setShowSubmissionForm(true)}
                  className="bg-white text-blue-600 hover:bg-gray-100 shadow-lg"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Project
                </Button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="p-6 card-rounded hover-lift transition-smooth">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1 font-body">Total Projects</p>
                    <p className="text-gray-900 font-header">{stats.totalProjects}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <CheckSquare className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-rounded hover-lift transition-smooth">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1 font-body">Pending Review</p>
                    <p className="text-gray-900 font-header">{stats.pendingProjects}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-rounded hover-lift transition-smooth">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1 font-body">Approved</p>
                    <p className="text-gray-900 font-header">{stats.approvedProjects}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-rounded hover-lift transition-smooth">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1 font-body">Total Credits</p>
                    <p className="text-gray-900 font-header">{stats.totalCredits.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Award className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Projects */}
            <Card className="card-rounded">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-gray-900 font-header">Recent Projects</CardTitle>
                <Button
                  variant="outline"
                  onClick={() => setActiveSection("projects")}
                >
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projects.slice(0, 3).map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <div className="text-2xl">{getCategoryIcon(project.category)}</div>
                        <div>
                          <h3 className="text-gray-900 font-body">{project.title}</h3>
                          <p className="text-sm text-gray-600 font-body">
                            {project.location.district}, {project.location.state}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                        <span className="text-sm text-gray-600 font-body">
                          {project.creditsRequested?.toLocaleString()} credits
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "projects":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-gray-900 font-header">My Projects</h2>
                <p className="text-gray-600 font-body">Manage and track your submitted projects</p>
              </div>
              <Button
                onClick={() => setShowSubmissionForm(true)}
                className="bg-brand-gradient hover:bg-brand-gradient-hover text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                Submit New Project
              </Button>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Projects Grid */}
            <div className="grid gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="p-6 card-rounded hover-lift transition-smooth">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="text-3xl">{getCategoryIcon(project.category)}</div>
                      <div>
                        <h3 className="text-gray-900 mb-1 font-header">{project.title}</h3>
                        <p className="text-gray-600 font-body">{project.category}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{project.location.district}, {project.location.state}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(project.submittedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(project.status)}>
                      {getStatusIcon(project.status)}
                      <span className="ml-1">{project.status}</span>
                    </Badge>
                  </div>

                  <p className="text-gray-600 mb-4 font-body leading-relaxed">{project.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6 text-sm text-gray-600">
                      <div>
                        <span className="font-body">Credits Requested:</span>
                        <span className="ml-1 font-medium text-gray-900">
                          {project.creditsRequested?.toLocaleString()}
                        </span>
                      </div>
                      {project.creditsIssued && (
                        <div>
                          <span className="font-body">Credits Issued:</span>
                          <span className="ml-1 font-medium text-green-600">
                            {project.creditsIssued.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </div>

                  {project.verifierComments && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600 font-body">
                        <span className="font-medium">Verifier Notes:</span> {project.verifierComments}
                      </p>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <Card className="p-12 text-center card-rounded">
                <CheckSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-gray-900 mb-2 font-header">No Projects Found</h3>
                <p className="text-gray-600 mb-6 font-body">
                  {searchTerm || statusFilter !== "all" 
                    ? "Try adjusting your search or filter criteria."
                    : "Submit your first project to get started with carbon credit verification."
                  }
                </p>
                <Button
                  onClick={() => setShowSubmissionForm(true)}
                  className="bg-brand-gradient hover:bg-brand-gradient-hover text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Submit New Project
                </Button>
              </Card>
            )}
          </div>
        );

      case "reports":
        return (
          <div className="space-y-6">
            <h2 className="text-gray-900 font-header">Reports & Analytics</h2>
            <Card className="p-12 text-center card-rounded">
              <BarChart3 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2 font-header">Reports Coming Soon</h3>
              <p className="text-gray-600 font-body">
                Detailed analytics and reporting features will be available soon.
              </p>
            </Card>
          </div>
        );

      case "profile":
        return (
          <div className="space-y-6">
            <h2 className="text-gray-900 font-header">Organization Profile</h2>
            <Card className="p-6 card-rounded">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-500 font-body">Organization Name</label>
                  <p className="text-gray-900 font-body">{ngoInfo.name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500 font-body">Email</label>
                  <p className="text-gray-900 font-body">{ngoInfo.email}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500 font-body">Registration ID</label>
                  <p className="text-gray-900 font-body">{ngoInfo.registrationId}</p>
                </div>
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Top Navigation */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-brand-gradient rounded-lg">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-gray-800 font-header">Blue Carbon MRV</span>
            </div>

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
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </Button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50">
                    <div className="p-4">
                      <h3 className="text-gray-900 mb-3 font-header">Notifications</h3>
                      <div className="space-y-2">
                        {notifications.slice(0, 3).map((notification) => (
                          <div key={notification.id} className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm font-body">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.timestamp}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-accent-ngo text-white">
                  {ngoInfo.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-smooth font-body ${
                    activeSection === item.id
                      ? "bg-accent-ngo text-white"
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
            {renderMainContent()}
          </div>
        </div>
      </div>
    </div>
  );
}