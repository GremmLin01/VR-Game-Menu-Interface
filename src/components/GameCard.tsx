import { Game, Difficulty } from '../types/game';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Users, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../i18n/LanguageContext';

interface GameCardProps {
  game: Game;
  onClick: () => void;
}

export function GameCard({ game, onClick }: GameCardProps) {
  const { t } = useLanguage();

  const getDifficultyColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 border-green-400';
      case 'medium': return 'text-yellow-400 border-yellow-400';
      case 'hardcore': return 'text-red-400 border-red-400';
      default: return 'text-blue-400 border-blue-400';
    }
  };

  // Safely access translations with fallbacks
  const translatedGame = t.games?.[game.titleKey] || {
    title: game.titleKey,
    description: '',
    tags: []
  };
  const genreLabel = t[game.genre] || game.genre;
  const difficultyLabel = t[game.difficulty] || game.difficulty;

  return (
    <Card 
      className="hologram cursor-pointer transform transition-all duration-200 active:scale-95 touch-target overflow-hidden"
      onClick={onClick}
    >
      <div className="relative h-40 lg:h-48 overflow-hidden">
        <ImageWithFallback
          src={game.image}
          alt={translatedGame.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute top-2 right-2">
          <Badge 
            variant="outline" 
            className={`${getDifficultyColor(game.difficulty)} bg-black/50 backdrop-blur-sm neon-glow text-xs lg:text-sm px-2 py-1`}
          >
            {difficultyLabel}
          </Badge>
        </div>
        <div className="absolute bottom-2 left-2 right-2">
          <h3 className="text-white neon-glow mb-1 text-sm lg:text-base tablet-optimized">{translatedGame.title}</h3>
          <p className="text-gray-300 text-xs lg:text-sm mb-1 line-clamp-2 tablet-optimized">{translatedGame.description}</p>
        </div>
      </div>

      <CardContent className="p-3 lg:p-4 space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="bg-secondary/50 text-primary border border-primary/30 text-xs lg:text-sm px-2 py-1">
            {genreLabel}
          </Badge>
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-3 h-3 lg:w-4 lg:h-4 fill-yellow-400" />
            <span className="text-xs lg:text-sm">4.8</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs lg:text-sm text-muted-foreground tablet-optimized">
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{game.players}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
