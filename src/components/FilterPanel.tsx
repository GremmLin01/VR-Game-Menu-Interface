import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { genres, difficulties, playerCounts, ageRatings } from '../data/games';
import { Genre, Difficulty } from '../types/game';
import { Filter, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface FilterPanelProps {
  selectedGenre: Genre | 'all';
  selectedDifficulty: Difficulty | 'all';
  selectedPlayers: string;
  selectedAge: string;
  onGenreChange: (genre: Genre | 'all') => void;
  onDifficultyChange: (difficulty: Difficulty | 'all') => void;
  onPlayersChange: (players: string) => void;
  onAgeChange: (age: string) => void;
  onClearFilters: () => void;
}

export function FilterPanel({
  selectedGenre,
  selectedDifficulty,
  selectedPlayers,
  selectedAge,
  onGenreChange,
  onDifficultyChange,
  onPlayersChange,
  onAgeChange,
  onClearFilters
}: FilterPanelProps) {
  const { t } = useLanguage();
  const hasActiveFilters = selectedGenre !== 'all' || selectedDifficulty !== 'all' || 
                          selectedPlayers !== 'all' || selectedAge !== 'all';

  const getGenreLabel = (genre: Genre | 'all') => {
    return t[genre];
  };

  const getDifficultyLabel = (difficulty: Difficulty | 'all') => {
    return t[difficulty];
  };

  return (
    <Card className="hologram mb-6">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            <CardTitle className="text-primary neon-glow">{t.filters}</CardTitle>
          </div>
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="flex items-center gap-1 text-sm text-muted-foreground active:text-accent transition-colors touch-target px-2 py-1 rounded"
            >
              <X className="w-4 h-4" />
              <span className="tablet-optimized">{t.clearFilters}</span>
            </button>
          )}
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <div className="space-y-2">
          <label className="text-xs lg:text-sm text-muted-foreground tablet-optimized">{t.genre}</label>
          <Select value={selectedGenre} onValueChange={onGenreChange}>
            <SelectTrigger className="bg-input/50 border-primary/30 active:border-primary transition-colors touch-target text-sm lg:text-base tablet-optimized">
              <SelectValue placeholder={t.genre}>
                {getGenreLabel(selectedGenre)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/30">
              {genres.map((genre) => (
                <SelectItem key={genre} value={genre} className="active:bg-primary/20 touch-target tablet-optimized">
                  {getGenreLabel(genre)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs lg:text-sm text-muted-foreground tablet-optimized">{t.difficulty}</label>
          <Select value={selectedDifficulty} onValueChange={onDifficultyChange}>
            <SelectTrigger className="bg-input/50 border-primary/30 active:border-primary transition-colors touch-target text-sm lg:text-base tablet-optimized">
              <SelectValue placeholder={t.difficulty}>
                {getDifficultyLabel(selectedDifficulty)}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/30">
              {difficulties.map((difficulty) => (
                <SelectItem key={difficulty} value={difficulty} className="active:bg-primary/20 touch-target tablet-optimized">
                  {getDifficultyLabel(difficulty)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs lg:text-sm text-muted-foreground tablet-optimized">{t.players}</label>
          <Select value={selectedPlayers} onValueChange={onPlayersChange}>
            <SelectTrigger className="bg-input/50 border-primary/30 active:border-primary transition-colors touch-target text-sm lg:text-base tablet-optimized">
              <SelectValue placeholder={t.players}>
                {selectedPlayers === 'all' ? t.all : selectedPlayers}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/30">
              {playerCounts.map((count) => (
                <SelectItem key={count} value={count} className="active:bg-primary/20 touch-target tablet-optimized">
                  {count === 'all' ? t.all : count}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs lg:text-sm text-muted-foreground tablet-optimized">{t.age}</label>
          <Select value={selectedAge} onValueChange={onAgeChange}>
            <SelectTrigger className="bg-input/50 border-primary/30 active:border-primary transition-colors touch-target text-sm lg:text-base tablet-optimized">
              <SelectValue placeholder={t.age}>
                {selectedAge === 'all' ? t.all : selectedAge}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/30">
              {ageRatings.map((age) => (
                <SelectItem key={age} value={age} className="active:bg-primary/20 touch-target tablet-optimized">
                  {age === 'all' ? t.all : age}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      {hasActiveFilters && (
        <CardContent className="pt-0">
          <div className="flex flex-wrap gap-2">
            {selectedGenre !== 'all' && (
              <Badge variant="outline" className="border-primary text-primary">
                {t.genre}: {getGenreLabel(selectedGenre)}
              </Badge>
            )}
            {selectedDifficulty !== 'all' && (
              <Badge variant="outline" className="border-accent text-accent">
                {getDifficultyLabel(selectedDifficulty)}
              </Badge>
            )}
            {selectedPlayers !== 'all' && (
              <Badge variant="outline" className="border-primary text-primary">
                {selectedPlayers} {t.players}
              </Badge>
            )}
            {selectedAge !== 'all' && (
              <Badge variant="outline" className="border-primary text-primary">
                {selectedAge}
              </Badge>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
