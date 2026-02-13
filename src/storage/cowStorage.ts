/**
 * Cow storage using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {Cow, Event} from '../types';

const COWS_KEY = '@cow_catalog_cows';
const EVENTS_KEY = '@cow_catalog_events';
const FILTERS_KEY = '@cow_catalog_filters';

/**
 * Initialize with sample data for demo purposes
 */
export async function initializeSampleData(): Promise<void> {
  try {
    const existingCows = await AsyncStorage.getItem(COWS_KEY);
    if (existingCows) {
      return; // Data already exists
    }

    const sampleCows: Cow[] = [
      {
        id: '1',
        earTag: 'TAG-001',
        sex: 'Female',
        pen: 'Pen A',
        status: 'Active',
        weight: 450,
        lastEventDate: '2024-02-10',
        createdAt: '2023-01-15',
      },
      {
        id: '2',
        earTag: 'TAG-002',
        sex: 'Male',
        pen: 'Pen B',
        status: 'Active',
        weight: 680,
        lastEventDate: '2024-02-12',
        createdAt: '2023-02-20',
      },
      {
        id: '3',
        earTag: 'TAG-003',
        sex: 'Female',
        pen: 'Pen A',
        status: 'In Treatment',
        weight: 420,
        lastEventDate: '2024-02-11',
        createdAt: '2023-03-10',
      },
      {
        id: '4',
        earTag: 'TAG-004',
        sex: 'Female',
        pen: 'Pen C',
        status: 'Active',
        weight: 480,
        lastEventDate: '2024-02-13',
        createdAt: '2023-04-05',
      },
      {
        id: '5',
        earTag: 'TAG-005',
        sex: 'Male',
        pen: 'Pen B',
        status: 'Deceased',
        weight: 650,
        lastEventDate: '2024-01-20',
        createdAt: '2022-12-10',
      },
    ];

    const sampleEvents: Event[] = [
      {
        id: 'e1',
        cowId: '1',
        type: 'Weight Check',
        date: '2024-02-10',
        description: 'Routine weight check',
        weight: 450,
      },
      {
        id: 'e2',
        cowId: '2',
        type: 'Weight Check',
        date: '2024-02-12',
        description: 'Routine weight check',
        weight: 680,
      },
      {
        id: 'e3',
        cowId: '3',
        type: 'Treatment',
        date: '2024-02-11',
        description: 'Antibiotic treatment started',
      },
      {
        id: 'e4',
        cowId: '4',
        type: 'Weight Check',
        date: '2024-02-13',
        description: 'Routine weight check',
        weight: 480,
      },
      {
        id: 'e5',
        cowId: '5',
        type: 'Death',
        date: '2024-01-20',
        description: 'Cow passed away',
      },
      {
        id: 'e6',
        cowId: '1',
        type: 'Moved',
        date: '2024-01-15',
        description: 'Moved to Pen A',
        previousPen: 'Pen D',
        newPen: 'Pen A',
      },
    ];

    await AsyncStorage.setItem(COWS_KEY, JSON.stringify(sampleCows));
    await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(sampleEvents));
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
}

/**
 * Get all cows (newest first)
 */
export async function getAllCows(): Promise<Cow[]> {
  try {
    const data = await AsyncStorage.getItem(COWS_KEY);
    if (data) {
      const cows: Cow[] = JSON.parse(data);
      return cows.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    }
    return [];
  } catch (error) {
    console.error('Error getting cows:', error);
    return [];
  }
}

/**
 * Get a cow by ID
 */
export async function getCowById(id: string): Promise<Cow | null> {
  try {
    const cows = await getAllCows();
    return cows.find(cow => cow.id === id) || null;
  } catch (error) {
    console.error('Error getting cow by ID:', error);
    return null;
  }
}

/**
 * Save a new cow
 */
export async function saveCow(cow: Cow): Promise<void> {
  try {
    const cows = await getAllCows();
    cows.push(cow);
    await AsyncStorage.setItem(COWS_KEY, JSON.stringify(cows));
  } catch (error) {
    console.error('Error saving cow:', error);
    throw error;
  }
}

/**
 * Check if ear tag already exists
 */
export async function earTagExists(earTag: string, excludeId?: string): Promise<boolean> {
  try {
    const cows = await getAllCows();
    return cows.some(cow => cow.earTag === earTag && cow.id !== excludeId);
  } catch (error) {
    console.error('Error checking ear tag:', error);
    return false;
  }
}

/**
 * Get all events for a cow
 */
export async function getCowEvents(cowId: string): Promise<Event[]> {
  try {
    const data = await AsyncStorage.getItem(EVENTS_KEY);
    if (data) {
      const allEvents: Event[] = JSON.parse(data);
      return allEvents.filter(event => event.cowId === cowId).sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }
    return [];
  } catch (error) {
    console.error('Error getting cow events:', error);
    return [];
  }
}

/**
 * Save a new event
 */
export async function saveEvent(event: Event): Promise<void> {
  try {
    const data = await AsyncStorage.getItem(EVENTS_KEY);
    const events: Event[] = data ? JSON.parse(data) : [];
    events.push(event);
    await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    
    // Update cow's last event date
    const cows = await getAllCows();
    const cowIndex = cows.findIndex(c => c.id === event.cowId);
    if (cowIndex !== -1) {
      cows[cowIndex].lastEventDate = event.date;
      if (event.weight !== undefined) {
        cows[cowIndex].weight = event.weight;
      }
      if (event.type === 'Moved' && event.newPen) {
        cows[cowIndex].pen = event.newPen;
      }
      if (event.type === 'Death') {
        cows[cowIndex].status = 'Deceased';
      }
      await AsyncStorage.setItem(COWS_KEY, JSON.stringify(cows));
    }
  } catch (error) {
    console.error('Error saving event:', error);
    throw error;
  }
}

/**
 * Get all unique pens
 */
export async function getAllPens(): Promise<string[]> {
  try {
    const cows = await getAllCows();
    const pens = new Set(cows.map(cow => cow.pen));
    return Array.from(pens).sort();
  } catch (error) {
    console.error('Error getting pens:', error);
    return [];
  }
}

/**
 * Save filters
 */
export async function saveFilters(filters: {
  searchQuery: string;
  status?: string;
  pen?: string;
}): Promise<void> {
  try {
    await AsyncStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
  } catch (error) {
    console.error('Error saving filters:', error);
  }
}

/**
 * Get saved filters
 */
export async function getFilters(): Promise<{
  searchQuery: string;
  status?: string;
  pen?: string;
}> {
  try {
    const data = await AsyncStorage.getItem(FILTERS_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return {searchQuery: ''};
  } catch (error) {
    console.error('Error getting filters:', error);
    return {searchQuery: ''};
  }
}
