
export interface LocationData {
  lat: number;
  lng: number;
  timestamp: number;
}

export interface LoveNote {
  id: string;
  content: string;
  sender: 'partner' | 'me';
  date: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
}
