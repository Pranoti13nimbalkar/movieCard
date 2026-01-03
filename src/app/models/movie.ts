
    export interface IMovie {
  id: number;
  title: string;
  genre: string;
  year: number;
  rating: number;
  duration: string;
  language: string;
  director: string;
  isHit: boolean;
  desc:string;
  releaseType?: 'Theatre' | 'OTT';
  ottPlatform?: 'Netflix' | 'Amazon Prime' | 'Hotstar' | 'Zee5';

  posterUrl?: string;
  avatarUrl?: string;

  cast?: string[];
  description?: string;
}

