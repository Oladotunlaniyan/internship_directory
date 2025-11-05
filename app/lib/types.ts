export interface RawFormData {
  "Email address": string;
  "Your full Name": string;
  "Your number": string;
  "What role did you intern in ?": string;
  "What other roles were available for interns": string;
  "Name of the establishment": string;
  "Address of the establishment": string;
  "state, city": string;
  "website of company": string;
  "Compensation": string;
  "How much was the compensation ? if any, kindly include other perks if there are any": string; 
  "Name and number of your direct supervisor(s)": string;
  "Any comments for juniors either in relation to the establishment or to the students ? ": string;
}

export interface ProcessedFormData{
  id: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  role: string;
  otherRoles: string;
  companyName: string;
  companyAddress: string;
  location: string;
  website: string;
  hasCompensation: string;
  compensationAmount: string;
  supervisorInfo: string;
  comments: string;
}

export interface InternshipHeaderProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onRefresh: () => void;
  totalInternships: number;
  viewMode?: 'grid' | 'list';
  onViewModeChange?: (mode: 'grid' | 'list') => void;
  showFilters?: boolean;
  onToggleFilters?: () => void;
}