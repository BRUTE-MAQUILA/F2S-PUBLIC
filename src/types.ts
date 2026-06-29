export type SeverityLevel = 'Minor' | 'Moderate' | 'High' | 'Critical';

export type IssueStatus =
  | 'Reported'
  | 'Verified'
  | 'Assigned'
  | 'Accepted'
  | 'In Progress'
  | 'In Inspection' | 'Resolved'
  | 'Closed';

export interface Comment {
  id: string;
  author: string;
  role: 'Citizen' | 'Authority' | 'AI Analyst';
  text: string;
  createdAt: string;
}

export interface Verification {
  userId: string;
  status: 'Exists' | 'Resolved' | 'Fake' | 'Active';
  timestamp: string;
}

export interface TimelineEvent {
  status: string;
  timestamp: string;
  updatedBy: string;
  note?: string;
}

export interface CivicIssue {
  id: string;
  title: string;
  description: string;
  aiSummary: string;
  category: string;
  subcategory: string;
  severity: SeverityLevel;
  status: IssueStatus;
  latitude: number; // custom map X percentage (0-100)
  longitude: number; // custom map Y percentage (0-100)
  landmark: string;
  imageUrl: string;
  voiceUrl?: string;
  department: string;
  confidence: number; // 0-100
  risk: string;
  emergency: boolean;
  suggestedAction: string;
  estimatedCost: number;
  estimatedTime: string;
  createdAt: string;
  updatedAt: string;
  upvotes: number;
  votedUsers: string[];
  verifications: { [userId: string]: 'Exists' | 'Resolved' | 'Fake' | 'Active' };
  assignedTo?: string; // department identifier or individual
  comments: Comment[];
  timeline: TimelineEvent[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'emergency' | 'success';
  createdAt: string;
  read: boolean;
}

export type DepartmentType =
  | 'Road Department'
  | 'Water Department'
  | 'Police'
  | 'Fire Department'
  | 'Electricity Board'
  | 'Sanitation Department';

export interface DepartmentInfo {
  id: string;
  name: DepartmentType;
  color: string;
  icon: string;
  phone: string;
}

export interface RouteHazard {
  id: string;
  title: string;
  latitude: number;
  longitude: number;
  severity: SeverityLevel;
}
