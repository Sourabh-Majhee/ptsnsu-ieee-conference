export interface UniversityCampus {
  id: string;
  name: string;
  address: string;
  areaAcres: number;
  distanceFromRailwayKm: string;
  distanceFromBusStandKm: string;
  notes: string;
  mapUrl: string;
}

export interface UniversityLeadershipMember {
  role: string;
  name: string;
  email?: string;
  phone?: string;
}

export interface UniversityContactDirectory {
  officialWebsite: string;
  generalPhones: string[];
  registrarPhone: string;
  admissionHelpline: string[];
  admissionHelplineHours: string;
  generalEmails: string[];
  vcEmail: string;
  registrarEmail: string;
}

export interface TravelModeInfo {
  mode: 'Rail' | 'Air' | 'Road';
  hubName: string;
  code?: string;
  distance: string;
  duration: string;
  details: string;
}

export interface NearbyPlace {
  name: string;
  distance: string;
  travelTime: string;
  description: string;
}

export interface UniversityProfile {
  name: string;
  shortName: string;
  hindiName: string;
  originYear: number;
  universityAct: string;
  upgradedYear: number;
  namedAfter: string;
  locationSummary: string;
  description: string;
  campuses: UniversityCampus[];
  leadership: UniversityLeadershipMember[];
  departments: string[];
  contacts: UniversityContactDirectory;
  travel: TravelModeInfo[];
  nearbyPlaces: NearbyPlace[];
}

export interface ConferenceInfo {
  acronym: string | null;
  editionTitle: string | null;
  subtitle: string | null;
  datesDisplay: string | null;
  mode: string | null;
  venueHall: string | null;
  ieeeRecordNumber: string | null;
  isbn: string | null;
  submissionPortalStatus: string | null;
  publisherNote: string | null;
  themeStatement: string | null;
}

export interface ConferenceOverviewResponse {
  university: UniversityProfile;
  conference: ConferenceInfo;
  dataSource: 'external-proxy' | 'unconnected';
}

export interface ImportantDate {
  id: string;
  milestone: string;
  date: string;
  notes?: string;
  extendedDate?: string;
}

export interface CallForPapersTrack {
  id: string;
  number: string;
  title: string;
  description: string;
  topics: string[];
  chair?: string;
}

export interface Speaker {
  id: string;
  name: string;
  designation: string;
  affiliation: string;
  topic: string;
  bio?: string;
  photoUrl?: string;
  keynoteType?: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  group: 'Patron' | 'General Chair' | 'TPC' | 'Advisory' | 'Organizing';
  affiliation: string;
  department?: string;
}

export interface ScheduleSession {
  id: string;
  day: string;
  date?: string;
  startTime: string;
  endTime: string;
  track: string;
  title: string;
  room: string;
  chair?: string;
  speaker?: string;
  sessionType?: string;
}

export interface FeeTier {
  id: string;
  category: string;
  earlyBirdInr: number | null;
  regularInr: number | null;
  earlyBirdUsd: number | null;
  regularUsd: number | null;
  includes: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  summary: string;
  category?: string;
  linkUrl?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: string;
  websiteUrl?: string;
  logoUrl?: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  format: string;
  description: string;
  fileUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface ApiListResponse<T> {
  items: T[];
  dataSource: 'external-proxy' | 'unconnected';
}

export interface SubmissionPayload {
  title: string;
  correspondingAuthor: string;
  email: string;
  affiliation: string;
  track: string;
  coAuthors?: string;
  abstract: string;
  keywords: string;
  manuscriptUrl?: string;
  originalityConfirmed: boolean;
}

export interface PaperSubmissionRecord {
  id: string;
  title: string;
  correspondingAuthor: string;
  affiliation: string;
  track: string;
  status: 'Received' | 'Under Review' | 'Accepted' | 'Revision Required' | 'Declined';
  submittedAt: string;
  keywords: string;
}

export interface RegistrationPayload {
  fullName: string;
  email: string;
  phone: string;
  affiliation: string;
  category: string;
  paperId?: string;
  attendanceMode: 'In-Person (Shahdol)' | 'Online Presentation';
  country: string;
}

export interface RegistrationRecord {
  id: string;
  fullName: string;
  affiliation: string;
  category: string;
  attendanceMode: string;
  paperId?: string;
  status: 'Pending Verification' | 'Confirmed';
  registeredAt: string;
}

export interface InquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  subject: string;
  receivedAt: string;
}

export interface ValidationResult<T> {
  valid: boolean;
  errors: Record<string, string>;
  value?: T;
}
