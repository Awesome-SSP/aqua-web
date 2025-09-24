export interface ProjectLocation {
  // GPS Coordinates
  latitude: number | null;
  longitude: number | null;
  
  // Structured Address
  country: string;
  state: string;
  district: string;
  pincode: string;
  landmark: string;
  
  // Detection method used
  detectionMethod: 'gps' | 'map' | 'manual';
}

export interface ProjectFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string; // This would be a blob URL or uploaded file URL
  uploadedAt: Date;
}

export interface Project {
  id: string;
  
  // NGO Information
  ngoId: string;
  ngoName: string;
  ngoEmail: string;
  ngoRegistrationId: string;
  
  // Project Details
  title: string;
  category: 'Ocean Cleanup' | 'Afforestation' | 'Renewable Energy' | 'Mangrove Restoration' | 'Seagrass Conservation' | 'Coral Reef Protection';
  description: string;
  
  // Location Information
  location: ProjectLocation;
  
  // File Uploads
  files: ProjectFile[];
  
  // Status & Timestamps
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  
  // Verifier Comments & Notes
  verifierComments?: string;
  verifierNotes?: string;
  
  // Credits Information (if approved)
  creditsRequested?: number;
  creditsIssued?: number;
}

export interface ProjectSubmissionData {
  title: string;
  category: Project['category'];
  description: string;
  location: ProjectLocation;
  files: File[];
  creditsRequested: number;
}