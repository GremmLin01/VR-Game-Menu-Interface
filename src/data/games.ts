import { Game, Genre, Difficulty } from "../types/game";

export const games: Game[] = [
  {
    id: "1",
    titleKey: "cyberArena",
    genre: "action",
    difficulty: "medium",
    players: "1-8",
    ageRating: "16+",
    duration: "15-30",
    image:
      "https://images.unsplash.com/photo-1759078634183-7b7ecc68ccc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGdhbWluZyUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzU5NTIxMDExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    screenshots: [
      "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBuZW9uJTIwZ2FtaW5nfGVufDF8fHx8MTc1OTQ5MTk0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1758524944936-777400e025d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBhZHZlbnR1cmUlMjBnYW1pbmd8ZW58MXx8fHwxNzU5NTIxMDE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    controlsKey: "cyberArena",
  },
  {
    id: "2",
    titleKey: "quantumHorror",
    genre: "horror",
    difficulty: "hardcore",
    players: "1-2",
    ageRating: "18+",
    duration: "30-45",
    image:
      "https://images.unsplash.com/photo-1665757400591-1f91897ff8f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBnYW1pbmclMjBkYXJrfGVufDF8fHx8MTc1OTUyMTAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    screenshots: [
      "https://images.unsplash.com/photo-1665757400591-1f91897ff8f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3Jyb3IlMjBnYW1pbmclMjBkYXJrfGVufDF8fHx8MTc1OTUyMTAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    controlsKey: "quantumHorror",
  },
  {
    id: "3",
    titleKey: "speedRacer",
    genre: "racing",
    difficulty: "medium",
    players: "1-6",
    ageRating: "12+",
    duration: "10-20",
    image:
      "https://images.unsplash.com/photo-1685039934357-c88f0c4aaa23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWNpbmclMjBnYW1lcyUyMHNwZWVkfGVufDF8fHx8MTc1OTUyMTAyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    screenshots: [
      "https://images.unsplash.com/photo-1685039934357-c88f0c4aaa23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWNpbmclMjBnYW1lcyUyMHNwZWVkfGVufDF8fHx8MTc1OTUyMTAyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    controlsKey: "speedRacer",
  },
  {
    id: "4",
    titleKey: "mindPuzzle",
    genre: "puzzle",
    difficulty: "easy",
    players: "1-4",
    ageRating: "6+",
    duration: "20-40",
    image:
      "https://images.unsplash.com/photo-1595707678349-4b3f482bfbd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXp6bGUlMjBnYW1lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU5NDg1MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    screenshots: [
      "https://images.unsplash.com/photo-1595707678349-4b3f482bfbd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXp6bGUlMjBnYW1lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU5NDg1MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    controlsKey: "mindPuzzle",
  },
  {
    id: "5",
    titleKey: "mindPuzzle",
    genre: "puzzle",
    difficulty: "easy",
    players: "1-4",
    ageRating: "6+",
    duration: "20-40",
    image:
      "https://images.unsplash.com/photo-1595707678349-4b3f482bfbd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXp6bGUlMjBnYW1lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU5NDg1MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    screenshots: [
      "https://images.unsplash.com/photo-1595707678349-4b3f482bfbd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdXp6bGUlMjBnYW1lJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU5NDg1MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    controlsKey: "mindPuzzle",
  },
];

export const genres: (Genre | 'all')[] = [
  "all",
  "action",
  "horror",
  "racing",
  "puzzle",
  "adventure",
  "simulator",
];

export const difficulties: (Difficulty | 'all')[] = [
  "all",
  "easy",
  "medium",
  "hardcore",
];

export const playerCounts = [
  "all",
  "1",
  "1-2",
  "1-4",
  "1-6",
  "1-8",
];

export const ageRatings = ["all", "6+", "12+", "16+", "18+"];
