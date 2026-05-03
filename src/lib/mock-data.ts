import { Event, UserProfile, Score } from './types';

export const MOCK_USERS: UserProfile[] = [
  { uid: 'admin-1', email: 'admin@cloudtab.com', name: 'Global Admin', role: 'admin' },
  { uid: 'judge-1', email: 'judge1@cloudtab.com', name: 'Justice Smith', role: 'judge' },
  { uid: 'organizer-1', email: 'org@cloudtab.com', name: 'Emily Organiser', role: 'organizer' },
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'evt-1',
    name: 'Municipal Science Fair 2024',
    category: 'Science & Tech',
    date: '2024-11-15',
    createdBy: 'organizer-1',
    description: 'Annual science and technology competition for high school students.',
    location: 'City Hall Plaza',
    attendeeCount: 120
  },
  {
    id: 'evt-2',
    name: 'Green City Hackathon',
    category: 'Coding',
    date: '2024-12-05',
    createdBy: 'admin-1',
    description: 'Building sustainable solutions for urban environments.',
    location: 'Tech Hub V',
    attendeeCount: 45
  }
];

export const MOCK_SCORES: Score[] = [
  { eventId: 'evt-1', judgeId: 'judge-1', score: 88, judgeName: 'Justice Smith', createdAt: '2024-11-15T10:00:00Z' },
  { eventId: 'evt-1', judgeId: 'judge-2', score: 92, judgeName: 'Judge Judy', createdAt: '2024-11-15T10:05:00Z' },
];