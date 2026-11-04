export interface CandidateRole {
  id: number;
  title: string;
}

export interface CandidateListItem {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  roles: CandidateRole[];
}
