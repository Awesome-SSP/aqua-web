import { useState } from "react";
import { motion } from "motion/react";
import { 
  MapPin, Eye, Download, CheckCircle, X, MessageSquare, 
  Calendar, User, FileText, Navigation, Map, Layers,
  AlertTriangle, Award, Clock, ExternalLink
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Project } from "../types/project";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProjectReviewDashboardProps {
  projects: Project[];
  onApprove: (projectId: string, credits: number, notes: string) => void;
  onReject: (projectId: string, reason: string) => void;
  onAddNotes: (projectId: string, notes: string) => void;
}

export function ProjectReviewDashboard({ 
  projects, 
  onApprove, 
  onReject, 
  onAddNotes 
}: ProjectReviewDashboardProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | null>(null);
  const [reviewComments, setReviewComments] = useState("");
  const [creditsToIssue, setCreditsToIssue] = useState(0);
  const [mapView, setMapView] = useState<'map' | 'satellite'>('map');

  const pendingProjects = projects.filter(p => p.status === 'pending');
  const reviewedProjects = projects.filter(p => p.status !== 'pending');

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'pending': return 'bg-orange-100 text-orange-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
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

  const handleReviewSubmit = () => {
    if (!selectedProject || !reviewAction) return;

    if (reviewAction === 'approve') {
      if (!creditsToIssue || creditsToIssue <= 0) {
        alert("Please specify the number of credits to issue.");
        return;
      }
      onApprove(selectedProject.id, creditsToIssue, reviewComments);
    } else {
      if (!reviewComments.trim()) {
        alert("Please provide a reason for rejection.");
        return;
      }
      onReject(selectedProject.id, reviewComments);
    }

    // Reset form
    setSelectedProject(null);
    setReviewAction(null);
    setReviewComments("");
    setCreditsToIssue(0);
  };

  const renderProjectCard = (project: Project) => (
    <Card 
      key={project.id}
      className="p-6 hover:shadow-lg transition-smooth hover-lift cursor-pointer card-rounded"
      onClick={() => setSelectedProject(project)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getCategoryIcon(project.category)}</div>
          <div>
            <h3 className="text-gray-900 font-header">{project.title}</h3>
            <p className="text-sm text-gray-600 font-body">{project.ngoName}</p>
          </div>
        </div>
        <Badge className={getStatusColor(project.status)}>
          {project.status}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div className="flex items-center space-x-2 text-gray-600">
          <Calendar className="h-4 w-4" />
          <span>{new Date(project.submittedAt).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <MapPin className="h-4 w-4" />
          <span>{project.location.district}, {project.location.state}</span>
        </div>
      </div>

      {/* Map Thumbnail */}
      <div className="relative h-32 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg mb-4 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <p className="text-xs text-gray-600">
            {project.location.latitude && project.location.longitude 
              ? `${project.location.latitude.toFixed(4)}, ${project.location.longitude.toFixed(4)}`
              : 'Location provided'
            }
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          <span className="font-body">Credits: {project.creditsRequested?.toLocaleString()}</span>
        </div>
        <Button size="sm" variant="outline">
          <Eye className="h-4 w-4 mr-2" />
          Review
        </Button>
      </div>
    </Card>
  );

  const renderDetailedReview = () => {
    if (!selectedProject) return null;

    return (
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-3 font-header">
              <span className="text-2xl">{getCategoryIcon(selectedProject.category)}</span>
              <span>Review Project: {selectedProject.title}</span>
            </DialogTitle>
          </DialogHeader>

          <div className="grid lg:grid-cols-2 gap-8 mt-6">
            {/* Left Panel - Project Details */}
            <div className="space-y-6">
              {/* NGO Information */}
              <Card className="p-6 card-rounded">
                <h3 className="text-gray-900 mb-4 font-header flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-600" />
                  NGO Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-500 font-body">Organization Name</span>
                    <p className="text-gray-900 font-body">{selectedProject.ngoName}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 font-body">Email</span>
                    <p className="text-gray-900 font-body">{selectedProject.ngoEmail}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 font-body">Registration ID</span>
                    <p className="text-gray-900 font-body">{selectedProject.ngoRegistrationId}</p>
                  </div>
                </div>
              </Card>

              {/* Project Details */}
              <Card className="p-6 card-rounded">
                <h3 className="text-gray-900 mb-4 font-header flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-green-600" />
                  Project Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <span className="text-sm text-gray-500 font-body">Category</span>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xl">{getCategoryIcon(selectedProject.category)}</span>
                      <p className="text-gray-900 font-body">{selectedProject.category}</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 font-body">Description</span>
                    <p className="text-gray-900 mt-1 leading-relaxed font-body">{selectedProject.description}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 font-body">Credits Requested</span>
                    <p className="text-gray-900 font-body">{selectedProject.creditsRequested?.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 font-body">Submitted</span>
                    <p className="text-gray-900 font-body">{new Date(selectedProject.submittedAt).toLocaleString()}</p>
                  </div>
                </div>
              </Card>

              {/* Uploaded Documents */}
              {selectedProject.files && selectedProject.files.length > 0 && (
                <Card className="p-6 card-rounded">
                  <h3 className="text-gray-900 mb-4 font-header flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-purple-600" />
                    Supporting Documents ({selectedProject.files.length})
                  </h3>
                  <div className="space-y-3">
                    {selectedProject.files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="text-sm text-gray-900 font-body">{file.name}</p>
                            <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>

            {/* Right Panel - Location & Actions */}
            <div className="space-y-6">
              {/* Location Verification */}
              <Card className="p-6 card-rounded">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-900 font-header flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                    Location Verification
                  </h3>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant={mapView === 'map' ? 'default' : 'outline'}
                      onClick={() => setMapView('map')}
                    >
                      <Map className="h-4 w-4 mr-1" />
                      Map
                    </Button>
                    <Button
                      size="sm"
                      variant={mapView === 'satellite' ? 'default' : 'outline'}
                      onClick={() => setMapView('satellite')}
                    >
                      <Layers className="h-4 w-4 mr-1" />
                      Satellite
                    </Button>
                  </div>
                </div>

                {/* Interactive Map Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-blue-200 via-green-100 to-blue-100 rounded-lg mb-4 flex items-center justify-center">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1728143673857-96d15afc4f8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGNvbnNlcnZhdGlvbiUyMHByb2plY3R8ZW58MXx8fHwxNzU4MDc1NTkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Project location map"
                    className="w-full h-full object-cover rounded-lg opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-lg text-center">
                      <MapPin className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-body">Project Location Pin</p>
                      {selectedProject.location.latitude && selectedProject.location.longitude && (
                        <p className="text-xs text-gray-600">
                          {selectedProject.location.latitude.toFixed(6)}, {selectedProject.location.longitude.toFixed(6)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Structured Location Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 font-body">Country</span>
                    <p className="text-gray-900 font-body">{selectedProject.location.country}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-body">State/Province</span>
                    <p className="text-gray-900 font-body">{selectedProject.location.state}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-body">District/City</span>
                    <p className="text-gray-900 font-body">{selectedProject.location.district}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-body">Pincode</span>
                    <p className="text-gray-900 font-body">{selectedProject.location.pincode}</p>
                  </div>
                </div>
                
                {selectedProject.location.landmark && (
                  <div className="mt-4 pt-4 border-t">
                    <span className="text-gray-500 font-body text-sm">Landmark</span>
                    <p className="text-gray-900 font-body">{selectedProject.location.landmark}</p>
                  </div>
                )}
                
                <div className="mt-4 pt-4 border-t">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {selectedProject.location.detectionMethod.toUpperCase()} Detection
                  </Badge>
                </div>
              </Card>

              {/* Verifier Actions */}
              {selectedProject.status === 'pending' && (
                <Card className="p-6 card-rounded">
                  <h3 className="text-gray-900 mb-4 font-header flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                    Verification Actions
                  </h3>

                  <Tabs value={reviewAction || 'notes'} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="approve" onClick={() => setReviewAction('approve')}>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </TabsTrigger>
                      <TabsTrigger value="reject" onClick={() => setReviewAction('reject')}>
                        <X className="h-4 w-4 mr-2" />
                        Reject
                      </TabsTrigger>
                      <TabsTrigger value="notes" onClick={() => setReviewAction(null)}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Notes
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="approve" className="space-y-4 mt-4">
                      <div>
                        <label className="text-sm text-gray-700 font-body">Credits to Issue</label>
                        <input
                          type="number"
                          value={creditsToIssue}
                          onChange={(e) => setCreditsToIssue(parseInt(e.target.value) || 0)}
                          className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
                          placeholder="Enter credits to issue"
                          min="1"
                          max={selectedProject.creditsRequested || 0}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Requested: {selectedProject.creditsRequested?.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-700 font-body">Approval Notes</label>
                        <Textarea
                          value={reviewComments}
                          onChange={(e) => setReviewComments(e.target.value)}
                          placeholder="Add notes about the approval..."
                          className="mt-1"
                        />
                      </div>
                      <Button 
                        onClick={handleReviewSubmit}
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve Project
                      </Button>
                    </TabsContent>

                    <TabsContent value="reject" className="space-y-4 mt-4">
                      <div>
                        <label className="text-sm text-gray-700 font-body">Rejection Reason *</label>
                        <Textarea
                          value={reviewComments}
                          onChange={(e) => setReviewComments(e.target.value)}
                          placeholder="Provide detailed reason for rejection..."
                          className="mt-1"
                          required
                        />
                      </div>
                      <Button 
                        onClick={handleReviewSubmit}
                        variant="destructive"
                        className="w-full"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Reject Project
                      </Button>
                    </TabsContent>

                    <TabsContent value="notes" className="space-y-4 mt-4">
                      <div>
                        <label className="text-sm text-gray-700 font-body">Verifier Notes</label>
                        <Textarea
                          value={reviewComments}
                          onChange={(e) => setReviewComments(e.target.value)}
                          placeholder="Add internal notes about this project..."
                          className="mt-1"
                        />
                      </div>
                      <Button 
                        onClick={() => {
                          onAddNotes(selectedProject.id, reviewComments);
                          setReviewComments("");
                        }}
                        variant="outline"
                        className="w-full"
                      >
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Save Notes
                      </Button>
                    </TabsContent>
                  </Tabs>
                </Card>
              )}

              {/* Previous Review Information */}
              {selectedProject.status !== 'pending' && (
                <Card className="p-6 card-rounded">
                  <h3 className="text-gray-900 mb-4 font-header flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-gray-600" />
                    Review History
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500 font-body">Status</span>
                      <Badge className={getStatusColor(selectedProject.status)}>
                        {selectedProject.status}
                      </Badge>
                    </div>
                    {selectedProject.reviewedAt && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 font-body">Reviewed Date</span>
                        <span className="text-sm text-gray-900 font-body">
                          {new Date(selectedProject.reviewedAt).toLocaleString()}
                        </span>
                      </div>
                    )}
                    {selectedProject.creditsIssued && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 font-body">Credits Issued</span>
                        <span className="text-sm text-gray-900 font-body">
                          {selectedProject.creditsIssued.toLocaleString()}
                        </span>
                      </div>
                    )}
                    {selectedProject.verifierComments && (
                      <div>
                        <span className="text-sm text-gray-500 font-body">Comments</span>
                        <p className="text-sm text-gray-900 mt-1 font-body">
                          {selectedProject.verifierComments}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1 font-body">Pending Review</p>
              <p className="text-gray-900 font-header">{pendingProjects.length}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1 font-body">Total Approved</p>
              <p className="text-gray-900 font-header">
                {projects.filter(p => p.status === 'approved').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 card-rounded hover-lift transition-smooth">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1 font-body">Credits Issued</p>
              <p className="text-gray-900 font-header">
                {projects
                  .filter(p => p.status === 'approved')
                  .reduce((sum, p) => sum + (p.creditsIssued || 0), 0)
                  .toLocaleString()
                }
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Projects Tabs */}
      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending" className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>Pending Review ({pendingProjects.length})</span>
          </TabsTrigger>
          <TabsTrigger value="reviewed" className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>Reviewed ({reviewedProjects.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          {pendingProjects.length === 0 ? (
            <Card className="p-12 text-center card-rounded">
              <Clock className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2 font-header">No Pending Projects</h3>
              <p className="text-gray-600 font-body">All submitted projects have been reviewed.</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingProjects.map(renderProjectCard)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="reviewed" className="mt-6">
          {reviewedProjects.length === 0 ? (
            <Card className="p-12 text-center card-rounded">
              <CheckCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2 font-header">No Reviewed Projects</h3>
              <p className="text-gray-600 font-body">Reviewed projects will appear here.</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviewedProjects.map(renderProjectCard)}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Detailed Review Modal */}
      {renderDetailedReview()}
    </div>
  );
}