export interface User {
  id: number;
  name: string;
  registrationDate: string;
  nationalId: string;
  familyCount: number;
  phone: string;
  lastVisit: string;
  status: 'active' | 'inactive';
}