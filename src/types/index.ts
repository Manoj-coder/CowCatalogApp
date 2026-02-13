/**
 * Type definitions for Cow Catalog App
 */

export type CowSex = 'Male' | 'Female';

export type CowStatus = 'Active' | 'In Treatment' | 'Deceased';

export type EventType = 'Weight Check' | 'Treatment' | 'Moved' | 'Death';

export interface Cow {
  id: string;
  earTag: string;
  sex: CowSex;
  pen: string;
  status: CowStatus;
  weight?: number;
  lastEventDate: string;
  createdAt: string;
}

export interface Event {
  id: string;
  cowId: string;
  type: EventType;
  date: string;
  description: string;
  weight?: number;
  previousPen?: string;
  newPen?: string;
}

export interface CowFilters {
  searchQuery: string;
  status?: CowStatus;
  pen?: string;
}

export interface RootStackParamList {
  CowList: undefined;
  AddCow: undefined;
  CowDetail: {cowId: string};
  [key: string]: object | undefined;
}
