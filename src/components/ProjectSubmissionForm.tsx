import { useState, useRef } from "react";
import { motion } from "motion/react";
import { 
  MapPin, Upload, X, FileText, Image as ImageIcon, Camera,
  Crosshair, Map, Navigation, CheckCircle, AlertCircle, Globe
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProjectSubmissionData, ProjectLocation } from "../types/project";

interface ProjectSubmissionFormProps {
  onSubmit: (data: ProjectSubmissionData) => void;
  onCancel: () => void;
}

export function ProjectSubmissionForm({ onSubmit, onCancel }: ProjectSubmissionFormProps) {
  const [formData, setFormData] = useState<ProjectSubmissionData>({
    title: "",
    category: "Ocean Cleanup" as const,
    description: "",
    location: {
      latitude: null,
      longitude: null,
      country: "",
      state: "",
      district: "",
      pincode: "",
      landmark: "",
      detectionMethod: "manual"
    },
    files: [],
    creditsRequested: 1000
  });

  const [locationMode, setLocationMode] = useState<'manual' | 'gps' | 'map'>('manual');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [uploadPreviews, setUploadPreviews] = useState<Array<{file: File, preview: string}>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    "Ocean Cleanup",
    "Afforestation", 
    "Renewable Energy",
    "Mangrove Restoration",
    "Seagrass Conservation",
    "Coral Reef Protection"
  ] as const;

  const handleInputChange = (field: keyof ProjectSubmissionData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (field: keyof ProjectLocation, value: any) => {
    setFormData(prev => ({
      ...prev,
      location: { ...prev.location, [field]: value }
    }));
  };

  const detectGPSLocation = async () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    setIsDetectingLocation(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Update coordinates
        handleLocationChange('latitude', latitude);
        handleLocationChange('longitude', longitude);
        handleLocationChange('detectionMethod', 'gps');
        
        // Reverse geocoding (mock implementation)
        // In a real app, you'd use Google Geocoding API or similar
        try {
          // Mock reverse geocoding response
          const mockAddress = {
            country: "India",
            state: "Maharashtra",
            district: "Mumbai",
            pincode: "400001",
            landmark: "Near Marine Drive"
          };
          
          Object.entries(mockAddress).forEach(([key, value]) => {
            handleLocationChange(key as keyof ProjectLocation, value);
          });
        } catch (error) {
          console.error("Reverse geocoding failed:", error);
        }
        
        setIsDetectingLocation(false);
        setLocationMode('gps');
      },
      (error) => {
        setIsDetectingLocation(false);
        alert("Unable to retrieve your location. Please enter manually.");
        console.error("Geolocation error:", error);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 600000 }
    );
  };

  const openMapModal = () => {
    // In a real implementation, this would open an interactive map modal
    // For demo purposes, we'll simulate selecting a location
    const mockMapSelection = {
      latitude: 19.0760,
      longitude: 72.8777,
      country: "India",
      state: "Maharashtra", 
      district: "Mumbai",
      pincode: "400001",
      landmark: "Near Gateway of India"
    };
    
    Object.entries(mockMapSelection).forEach(([key, value]) => {
      handleLocationChange(key as keyof ProjectLocation, value);
    });
    handleLocationChange('detectionMethod', 'map');
    setLocationMode('map');
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    // Validate file types and sizes
    const validFiles = files.filter(file => {
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        alert(`File ${file.name} is too large. Maximum size is 10MB.`);
        return false;
      }
      return true;
    });

    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadPreviews(prev => [...prev, {
          file,
          preview: e.target?.result as string
        }]);
      };
      reader.readAsDataURL(file);
    });

    setFormData(prev => ({
      ...prev,
      files: [...prev.files, ...validFiles]
    }));
  };

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
    setUploadPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.title.trim()) {
      alert("Please enter a project title.");
      return;
    }
    
    if (!formData.description.trim()) {
      alert("Please enter a project description.");
      return;
    }
    
    if (!formData.location.country || !formData.location.state) {
      alert("Please provide location information.");
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-8 items-start"
        >
          {/* Left Panel - Eco Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:sticky top-8"
          >
            <Card className="p-8 bg-gradient-to-br from-green-100 to-blue-100 border-0 card-rounded">
              <div className="text-center mb-6">
                <h2 className="text-gray-800 mb-4 font-header">Submit Your Conservation Project</h2>
                <p className="text-gray-600 font-body">
                  Help us verify and support your environmental impact initiatives through our transparent blockchain system.
                </p>
              </div>
              
              <div className="relative mb-6">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1675135581467-93cb5f018b96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28lMjBwcm9qZWN0JTIwbmF0dXJlJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc1ODA3NTU4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Eco project nature illustration"
                  className="w-full h-64 object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent rounded-xl"></div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-700 font-body">Blockchain verified submissions</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                  <Globe className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-gray-700 font-body">Global impact tracking</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-white/60 rounded-lg">
                  <MapPin className="h-5 w-5 text-teal-600" />
                  <span className="text-sm text-gray-700 font-body">Precise location verification</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Panel - Submission Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-8 bg-white shadow-xl border-0 card-rounded">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Project Details Section */}
                <div className="space-y-6">
                  <h3 className="text-gray-900 font-header flex items-center border-b border-gray-200 pb-3">
                    <FileText className="h-5 w-5 mr-2 text-green-600" />
                    Project Details
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Project Title *</Label>
                      <Input
                        id="title"
                        placeholder="Enter your project title"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="category">Project Category *</Label>
                      <Select 
                        value={formData.category} 
                        onValueChange={(value) => handleInputChange('category', value)}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select project category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="description">Project Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe your project's environmental impact and goals (max 500 characters)"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        className="mt-2 min-h-24 resize-none"
                        maxLength={500}
                      />
                      <div className="text-right text-xs text-gray-500 mt-1">
                        {formData.description.length}/500 characters
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="credits">Credits Requested</Label>
                      <Input
                        id="credits"
                        type="number"
                        placeholder="1000"
                        value={formData.creditsRequested}
                        onChange={(e) => handleInputChange('creditsRequested', parseInt(e.target.value) || 0)}
                        className="mt-2"
                        min="1"
                      />
                    </div>
                  </div>
                </div>

                {/* Location Section */}
                <div className="space-y-6">
                  <h3 className="text-gray-900 font-header flex items-center border-b border-gray-200 pb-3">
                    <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                    Location Information
                  </h3>

                  {/* Location Input Options */}
                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      type="button"
                      variant={locationMode === 'gps' ? 'default' : 'outline'}
                      onClick={detectGPSLocation}
                      disabled={isDetectingLocation}
                      className="flex items-center justify-center p-3"
                    >
                      <Crosshair className="h-4 w-4 mr-2" />
                      {isDetectingLocation ? 'Detecting...' : 'Auto GPS'}
                    </Button>
                    
                    <Button
                      type="button"
                      variant={locationMode === 'map' ? 'default' : 'outline'}
                      onClick={openMapModal}
                      className="flex items-center justify-center p-3"
                    >
                      <Map className="h-4 w-4 mr-2" />
                      Map Search
                    </Button>
                    
                    <Button
                      type="button"
                      variant={locationMode === 'manual' ? 'default' : 'outline'}
                      onClick={() => setLocationMode('manual')}
                      className="flex items-center justify-center p-3"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Manual Entry
                    </Button>
                  </div>

                  {/* GPS Coordinates Display */}
                  {(formData.location.latitude && formData.location.longitude) && (
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center space-x-2 text-sm text-green-700">
                        <MapPin className="h-4 w-4" />
                        <span>
                          GPS: {formData.location.latitude.toFixed(6)}, {formData.location.longitude.toFixed(6)}
                        </span>
                        <Badge variant="secondary" className="bg-green-100 text-green-700">
                          {formData.location.detectionMethod.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  )}

                  {/* Structured Address Form */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="country">Country *</Label>
                      <Input
                        id="country"
                        placeholder="Enter country"
                        value={formData.location.country}
                        onChange={(e) => handleLocationChange('country', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State/Province *</Label>
                      <Input
                        id="state"
                        placeholder="Enter state"
                        value={formData.location.state}
                        onChange={(e) => handleLocationChange('state', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="district">District/City</Label>
                      <Input
                        id="district"
                        placeholder="Enter district"
                        value={formData.location.district}
                        onChange={(e) => handleLocationChange('district', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="pincode">Pincode/ZIP</Label>
                      <Input
                        id="pincode"
                        placeholder="Enter pincode"
                        value={formData.location.pincode}
                        onChange={(e) => handleLocationChange('pincode', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="landmark">Landmark/Reference</Label>
                    <Input
                      id="landmark"
                      placeholder="Nearby landmark or reference point"
                      value={formData.location.landmark}
                      onChange={(e) => handleLocationChange('landmark', e.target.value)}
                      className="mt-2"
                    />
                  </div>
                </div>

                {/* File Upload Section */}
                <div className="space-y-6">
                  <h3 className="text-gray-900 font-header flex items-center border-b border-gray-200 pb-3">
                    <Upload className="h-5 w-5 mr-2 text-purple-600" />
                    Supporting Documents
                  </h3>

                  <div className="space-y-4">
                    <div
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 font-body">
                        Click to upload certificates, land ownership proof, or project proposals
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Supports PDF, DOC, DOCX, JPG, PNG (Max 10MB each)
                      </p>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                    />

                    {/* File Previews */}
                    {uploadPreviews.length > 0 && (
                      <div className="space-y-3">
                        {uploadPreviews.map((item, index) => (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="flex-shrink-0">
                              {item.file.type.startsWith('image/') ? (
                                <img
                                  src={item.preview}
                                  alt={item.file.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                              ) : (
                                <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                                  <FileText className="h-6 w-6 text-blue-600" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-900 truncate font-body">{item.file.name}</p>
                              <p className="text-xs text-gray-500">{(item.file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-6 border-t border-gray-200">
                  <Button
                    type="submit"
                    className="flex-1 bg-brand-gradient hover:bg-brand-gradient-hover text-white py-3 text-lg transition-smooth hover-scale"
                  >
                    Submit Project for Review
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    className="px-8 py-3"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}