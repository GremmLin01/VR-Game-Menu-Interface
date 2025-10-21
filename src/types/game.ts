export type Genre = 'action' | 'horror' | 'racing' | 'puzzle' | 'adventure' | 'simulator';
export type Difficulty = 'easy' | 'medium' | 'hardcore';

export interface Game {
  id: string;
  titleKey: 'cyberArena' | 'quantumHorror' | 'speedRacer' | 'mindPuzzle';
  genre: Genre;
  difficulty: Difficulty;
  players: string;
  ageRating: string;
  duration: string;
  image: string;
  screenshots: string[];
  trailer?: string;
  controlsKey: 'cyberArena' | 'quantumHorror' | 'speedRacer' | 'mindPuzzle';
  description?: string;  // краткое описание
  controls?: string;     // схема управления
}
