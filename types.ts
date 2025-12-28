
export interface LoveNote {
  id: string;
  title: string;
  content: string;
  timestamp: string;
  category?: 'Memories' | 'Calls' | 'Texts' | 'Care' | 'Promises' | 'Dreams';
  iconType?: 'location' | 'heart' | 'compass' | 'message' | 'star' | 'video' | 'music' | 'moon' | 'gift' | 'camera' | 'cloud' | 'plane' | 'sparkles' | 'sun' | 'teddy';
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
}
