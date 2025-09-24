import { useState } from "react";
import { motion } from "motion/react";
import { 
  Waves, Bell, User, ChevronDown, Home, Users, Leaf, FileText, BarChart3,
  CheckCircle, XCircle, Building2, TrendingUp, Globe, AlertTriangle,
  Download, Settings, LogOut, ChevronRight, UserCheck, ShoppingCart,
  Calendar, Award, Filter, Plus, Eye, Search, MapPin
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { ProjectReviewDashboard } from "./ProjectReviewDashboard";
import { Project } from "../types/project";
import { PageType } from "../App";

interface AdminDashboardProps {
  onNavigate: (page: PageType) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock projects data - in real app this would come from API
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "PROJ-001",
      ngoId: "NGO-001",
      ngoName: "Ocean Conservation Alliance",
      ngoEmail: "contact@oceanalliance.org",
      ngoRegistrationId: "NGO-2023-OCA-001",
      title: "Mangrove Restoration Phase 1",
      category: "Mangrove Restoration",
      description: "Large-scale mangrove restoration project covering 500 hectares of degraded coastal areas to enhance carbon sequestration and biodiversity.",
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
      files: [
        {
          id: "FILE-001",
          name: "project-proposal.pdf",
          type: "application/pdf",
          size: 2548000,
          url: "#",
          uploadedAt: new Date("2024-01-14")
        },
        {
          id: "FILE-002", 
          name: "environmental-impact.pdf",
          type: "application/pdf",
          size: 1890000,
          url: "#",
          uploadedAt: new Date("2024-01-14")
        }
      ],
      status: "pending",
      submittedAt: new Date("2024-01-15"),
      creditsRequested: 2500
    },
    {
      id: "PROJ-002",
      ngoId: "NGO-002",
      ngoName: "Coastal Restoration Foundation",
      ngoEmail: "info@coastalrestoration.org", 
      ngoRegistrationId: "NGO-2023-CRF-002",
      title: "Seagrass Meadow Conservation",
      category: "Seagrass Conservation",
      description: "Community-based seagrass restoration program involving local fishermen to restore 200 hectares of degraded seagrass beds.",
      location: {
        latitude: 11.2588,
        longitude: 75.7804,
        country: "India",
        state: "Kerala",
        district: "Kozhikode", 
        pincode: "673001",
        landmark: "Kozhikode Beach Area",
        detectionMethod: "map"
      },
      files: [
        {
          id: "FILE-003",
          name: "baseline-study.pdf", 
          type: "application/pdf",
          size: 3200000,
          url: "#",
          uploadedAt: new Date("2024-01-10")
        }
      ],
      status: "approved",
      submittedAt: new Date("2024-01-10"),
      reviewedAt: new Date("2024-01-18"),  
      creditsRequested: 1800,
      creditsIssued: 1800,
      reviewedBy: "Dr. Sarah Chen",
      verifierComments: "Excellent documentation and clear environmental impact assessment. Project meets all verification criteria."
    },
    {
      id: "PROJ-003",
      ngoId: "NGO-003", 
      ngoName: "Marine Ecosystem Trust",
      ngoEmail: "contact@marineecosystem.org",
      ngoRegistrationId: "NGO-2023-MET-003",
      title: "Coral Reef Protection Initiative",
      category: "Coral Reef Protection",
      description: "Multi-year coral reef protection and restoration project targeting 50 hectares of degraded coral reefs.",
      location: {
        latitude: 15.2993,
        longitude: 74.1240,
        country: "India", 
        state: "Goa",
        district: "North Goa",
        pincode: "403001",
        landmark: "Anjuna Beach Protected Area",
        detectionMethod: "manual"
      },
      files: [
        {
          id: "FILE-004",
          name: "coral-assessment.pdf",
          type: "application/pdf", 
          size: 4100000,
          url: "#",
          uploadedAt: new Date("2024-01-08")
        }
      ],
      status: "rejected",
      submittedAt: new Date("2024-01-08"),
      reviewedAt: new Date("2024-01-16"),
      creditsRequested: 1200,
      reviewedBy: "Dr. Sarah Chen", 
      verifierComments: "Insufficient baseline data provided. Please include detailed pre-restoration coral coverage assessment and biodiversity surveys."
    }
  ]);

  // Form states
  const [issueCreditForm, setIssueCreditForm] = useState({
    organization: "",
    credits: "",
    issueDate: "",
    notes: ""
  });

  const stats = [
    {
      title: "Total NGO Projects",
      value: projects.length.toString(),
      change: `+${projects.filter(p => new Date(p.submittedAt) > new Date(Date.now() - 30*24*60*60*1000)).length} this month`,
      icon: Leaf,
      color: "green",
      bgGradient: "from-green-500 to-emerald-600"
    },
    {
      title: "Pending Reviews", 
      value: projects.filter(p => p.status === 'pending').length.toString(),
      change: "Needs attention",
      icon: AlertTriangle,
      color: "orange",
      bgGradient: "from-orange-500 to-amber-600"
    },
    {
      title: "Approved Projects",
      value: projects.filter(p => p.status === 'approved').length.toString(),
      change: "Active credits",
      icon: CheckCircle,
      color: "blue",
      bgGradient: "from-blue-500 to-cyan-600"
    },
    {
      title: "Total Credits Issued",
      value: projects.filter(p => p.status === 'approved').reduce((sum, p) => sum + (p.creditsIssued || 0), 0).toLocaleString(),
      change: "tCO₂ equivalent",
      icon: Award,
      color: "purple",
      bgGradient: "from-blue-600 via-green-500 to-emerald-600"
    }
  ];

  const pendingNGOs = [
    {
      id: "NGO-001",
      name: "Ocean Conservation Alliance",
      registrationId: "OCA-2024-001",
      location: "North America",
      status: "Under Review",
      submittedDate: "2024-01-15"
    },
    {
      id: "NGO-002", 
      name: "Mangrove Restoration Society",
      registrationId: "MRS-2024-002",
      location: "Asia",
      status: "Pending Verification",
      submittedDate: "2024-01-12"
    },
    {
      id: "NGO-003",
      name: "Coastal Protection Foundation",
      registrationId: "CPF-2024-003", 
      location: "Europe",
      status: "Documentation Required",
      submittedDate: "2024-01-10"
    }
  ];

  const buyers = [
    {
      id: "BYR-001",
      name: "EcoTech Solutions",
      company: "EcoTech Inc.",
      category: "Technology",
      creditsPurchased: "1,250 tCO₂",
      totalSpent: "$31,250",
      joinDate: "2023-08-15"
    },
    {
      id: "BYR-002",
      name: "Green Energy Corp",
      company: "GreenCorp Ltd.",
      category: "Energy",
      creditsPurchased: "2,100 tCO₂",
      totalSpent: "$52,500",
      joinDate: "2023-07-22"
    }
  ];

  const navigationItems = [
    { 
      id: "dashboard", 
      label: "Dashboard", 
      icon: Home,
      subItems: []
    },
    { 
      id: "project-review", 
      label: "Project Review", 
      icon: FileText,
      subItems: []
    },
    { 
      id: "user-management", 
      label: "User Management", 
      icon: Users,
      subItems: [
        { id: "ngo-approvals", label: "NGO Approvals" },
        { id: "buyer-list", label: "Buyer List" }
      ]
    },
    { 
      id: "carbon-credits", 
      label: "Carbon Credits", 
      icon: Leaf,
      subItems: [
        { id: "issue-credits", label: "Issue Credits" },
        { id: "track-credits", label: "Track Credits" }
      ]  
    },
    { 
      id: "reports", 
      label: "Reports", 
      icon: BarChart3,
      subItems: [
        { id: "ngo-reports", label: "NGO Reports" },
        { id: "buyer-transactions", label: "Buyer Transactions" }
      ]
    },
  ];

  const notifications = [
    {
      id: 1,
      type: "pending",
      message: "New project submission from Ocean Conservation Alliance requires review",
      timestamp: "2 hours ago",
      read: false,
    },
    {
      id: 2,
      type: "approved",
      message: "Seagrass Conservation project approved - 1,800 credits issued",
      timestamp: "1 day ago",
      read: false,
    },
    {
      id: 3,
      type: "rejected",
      message: "Coral Reef Protection project rejected - feedback provided",
      timestamp: "3 days ago",
      read: true,
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Under Review": return "bg-yellow-100 text-yellow-800";
      case "Pending Verification": return "bg-blue-100 text-blue-800";
      case "Documentation Required": return "bg-red-100 text-red-800";
      case "Pending Review": return "bg-orange-100 text-orange-800";
      case "Under Verification": return "bg-purple-100 text-purple-800";
      case "Active": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleMenuClick = (itemId: string) => {
    if (navigationItems.find(item => item.id === itemId)?.subItems.length > 0) {
      setExpandedMenu(expandedMenu === itemId ? null : itemId);
    } else {
      setActiveSection(itemId);
      setExpandedMenu(null);
    }
  };

  const handleSubmenuClick = (parentId: string, subId: string) => {
    setActiveSection(`${parentId}-${subId}`);
  };

  const handleProjectApprove = (projectId: string, credits: number, notes: string) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            status: 'approved' as const,
            creditsIssued: credits,
            reviewedAt: new Date(),
            reviewedBy: "Admin User",
            verifierComments: notes
          }
        : project
    ));
  };

  const handleProjectReject = (projectId: string, reason: string) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            status: 'rejected' as const,
            reviewedAt: new Date(),
            reviewedBy: "Admin User", 
            verifierComments: reason
          }
        : project
    ));
  };

  const handleAddNotes = (projectId: string, notes: string) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, verifierNotes: notes }
        : project
    ));
  };

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleIssueCreditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Issuing credits:", issueCreditForm);
    // Reset form
    setIssueCreditForm({
      organization: "",
      credits: "",
      issueDate: "",
      notes: ""
    });
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-8">
            {/* Welcome Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-gray-900 mb-2 font-header">Welcome, Admin 👋</h1>
              <p className="text-gray-600 font-body">Here's what's happening with your Blue Carbon MRV Portal today.</p>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="cursor-pointer"
                >
                  <Card className="p-6 bg-white border-0 shadow-lg hover:shadow-2xl transition-smooth card-rounded">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.bgGradient} shadow-lg`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600 font-body">{stat.title}</p>
                      <p className="text-gray-900 font-header">{stat.value}</p>
                      <p className="text-sm text-green-600 font-body">{stat.change}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Quick Overview */}
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card className="bg-white border-0 shadow-lg card-rounded">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 font-header">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                      <span>Pending Project Reviews</span>
                      <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                        {projects.filter(p => p.status === 'pending').length} Pending
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {projects.filter(p => p.status === 'pending').slice(0, 3).map((project) => (
                        <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="text-gray-900 font-body">{project.title}</p>
                            <p className="text-sm text-gray-500 font-body">{project.ngoName}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-600 font-body">
                              {project.creditsRequested?.toLocaleString()} credits
                            </span>
                            <Button 
                              size="sm" 
                              onClick={() => setActiveSection("project-review")}
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              Review
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="bg-white border-0 shadow-lg card-rounded">
                  <CardHeader>
                    <CardTitle className="font-header">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      className="w-full justify-start bg-brand-gradient hover:bg-brand-gradient-hover text-white"
                      onClick={() => setActiveSection("project-review")}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Review Projects  
                    </Button>
                    <Button 
                      className="w-full justify-start bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => setActiveSection("carbon-credits-issue-credits")}
                    >
                      <Leaf className="w-4 h-4 mr-2" />
                      Issue New Credits
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case "project-review":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-gray-900 font-header">Project Review Dashboard</h1>
                <p className="text-gray-600 font-body">Review and approve NGO carbon credit project submissions</p>
              </div>
            </div>

            <ProjectReviewDashboard
              projects={projects}
              onApprove={handleProjectApprove}
              onReject={handleProjectReject}
              onAddNotes={handleAddNotes}
            />
          </div>
        );
      
      case "user-management-ngo-approvals":
      case "user-management-buyer-list":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-gray-900 font-header">User Management</h1>
              <div className="flex space-x-2">
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <Card className="bg-white border-0 shadow-lg card-rounded">
              <CardContent className="p-6">
                <Tabs defaultValue={activeSection.includes("ngo-approvals") ? "ngo-approvals" : "buyer-list"}>
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger 
                      value="ngo-approvals"
                      onClick={() => setActiveSection("user-management-ngo-approvals")}
                    >
                      <UserCheck className="w-4 h-4 mr-2" />
                      NGO Approvals
                    </TabsTrigger>
                    <TabsTrigger 
                      value="buyer-list"
                      onClick={() => setActiveSection("user-management-buyer-list")}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Buyer List
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="ngo-approvals" className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Organization Name</TableHead>
                          <TableHead>Registration ID</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pendingNGOs.map((ngo) => (
                          <TableRow key={ngo.id}>
                            <TableCell className="text-gray-900 font-body">{ngo.name}</TableCell>
                            <TableCell className="text-gray-600 font-body">{ngo.registrationId}</TableCell>
                            <TableCell className="text-gray-600 font-body">{ngo.location}</TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(ngo.status)} variant="secondary">
                                {ngo.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </Button>
                                <Button size="sm" variant="destructive">
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>

                  <TabsContent value="buyer-list" className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Buyer Name</TableHead>
                          <TableHead>Company</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Credits Purchased</TableHead>
                          <TableHead>Total Spent</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {buyers.map((buyer) => (
                          <TableRow key={buyer.id}>
                            <TableCell className="text-gray-900 font-body">{buyer.name}</TableCell>
                            <TableCell className="text-gray-600 font-body">{buyer.company}</TableCell>
                            <TableCell className="text-gray-600 font-body">{buyer.category}</TableCell>
                            <TableCell className="text-gray-600 font-body">{buyer.creditsPurchased}</TableCell>
                            <TableCell className="text-green-600 font-semibold font-body">{buyer.totalSpent}</TableCell>
                            <TableCell>
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 w-4 mr-1" />
                                View
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        );

      case "carbon-credits-issue-credits":
        return (
          <div className="space-y-6">
            <h1 className="text-gray-900 font-header">Issue Carbon Credits</h1>
            
            <Card className="bg-white border-0 shadow-lg card-rounded">
              <CardContent className="p-6">
                <form onSubmit={handleIssueCreditSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="organization">NGO/Organization</Label>
                      <Select 
                        value={issueCreditForm.organization} 
                        onValueChange={(value) => setIssueCreditForm({...issueCreditForm, organization: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select organization" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ocean-alliance">Ocean Conservation Alliance</SelectItem>
                          <SelectItem value="coastal-foundation">Coastal Restoration Foundation</SelectItem>
                          <SelectItem value="marine-trust">Marine Ecosystem Trust</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="credits">Credits Amount (tCO₂)</Label>
                      <Input
                        id="credits"
                        type="number"
                        placeholder="Enter credits amount"
                        value={issueCreditForm.credits}
                        onChange={(e) => setIssueCreditForm({...issueCreditForm, credits: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="issueDate">Issue Date</Label>
                      <Input
                        id="issueDate"
                        type="date"
                        value={issueCreditForm.issueDate}
                        onChange={(e) => setIssueCreditForm({...issueCreditForm, issueDate: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes (Optional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Additional notes..."
                        value={issueCreditForm.notes}
                        onChange={(e) => setIssueCreditForm({...issueCreditForm, notes: e.target.value})}
                      />
                    </div>
                  </div>
                  <Button type="submit" className="bg-brand-gradient hover:bg-brand-gradient-hover text-white">
                    <Award className="w-4 h-4 mr-2" />
                    Issue Credits
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-gray-900 mb-4 font-header">Section Under Development</h2>
            <p className="text-gray-600 font-body">This section is currently being developed.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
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
                <AvatarFallback className="bg-accent-admin text-white">AD</AvatarFallback>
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
              {navigationItems.map((item) => (
                <div key={item.id}>
                  <button
                    onClick={() => handleMenuClick(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-smooth font-body ${
                      activeSection === item.id || activeSection.startsWith(item.id + '-')
                        ? "bg-accent-admin text-white"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon className="h-5 w-5 mr-3" />
                      {item.label}
                    </div>
                    {item.subItems.length > 0 && (
                      <ChevronRight 
                        className={`h-4 w-4 transition-transform ${
                          expandedMenu === item.id ? 'rotate-90' : ''
                        }`} 
                      />
                    )}
                  </button>
                  
                  {item.subItems.length > 0 && expandedMenu === item.id && (
                    <div className="ml-4 mt-2 space-y-1">
                      {item.subItems.map((subItem) => (
                        <button
                          key={subItem.id}
                          onClick={() => handleSubmenuClick(item.id, subItem.id)}
                          className={`w-full text-left px-4 py-2 rounded-lg transition-smooth text-sm font-body ${
                            activeSection === `${item.id}-${subItem.id}`
                              ? "bg-gray-200 text-gray-900"
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {subItem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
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