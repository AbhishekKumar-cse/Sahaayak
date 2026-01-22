export type SearchResult = {
  id: string;
  location: string;
  timestamp: string;
  modality: 'image' | 'audio' | 'text' | 'sensor';
  urgency: 'Low' | 'Medium' | 'High';
  content: string;
  imageUrl?: string;
  imageHint?: string;
};

export const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    location: 'Sector-18',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    modality: 'image',
    urgency: 'High',
    content: 'Satellite image showing significant flooding.',
    imageUrl: 'https://picsum.photos/seed/flood1/400/300',
    imageHint: 'flooded street',
  },
  {
    id: '2',
    location: 'Sector-18',
    timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(),
    modality: 'audio',
    urgency: 'High',
    content: 'SOS call transcript: "We are trapped on the roof... water is rising fast."',
  },
  {
    id: '3',
    location: 'Sector-12',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    modality: 'text',
    urgency: 'Medium',
    content: 'Social media post: "Heavy rains in Sector-12, roads are blocked."',
  },
  {
    id: '4',
    location: 'Sector-18',
    timestamp: new Date(Date.now() - 0.5 * 60 * 60 * 1000).toISOString(),
    modality: 'sensor',
    urgency: 'High',
    content: 'Water level sensor #A45 breached critical threshold of 5 meters.',
  },
  {
    id: '5',
    location: 'Sector-7',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    modality: 'image',
    urgency: 'Medium',
    content: 'Drone footage shows submerged vehicles.',
    imageUrl: 'https://picsum.photos/seed/flood2/400/300',
    imageHint: 'rescue boat',
  },
  {
    id: '6',
    location: 'Sector-12',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    modality: 'audio',
    urgency: 'Low',
    content: 'Call transcript: "Requesting status update for Sector-12, power is out."',
  },
];
