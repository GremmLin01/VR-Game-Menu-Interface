import { Game, Difficulty } from '../types/game';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Users, Star, Gamepad2, Play } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

interface GameDetailsProps {
  game: Game;
  onBack: () => void;
}

export function GameDetails({ game, onBack }: GameDetailsProps) {
  const { t } = useLanguage();

  const getDifficultyColor = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 border-green-400 bg-green-400/10';
      case 'medium': return 'text-yellow-400 border-yellow-400 bg-yellow-400/10';
      case 'hardcore': return 'text-red-400 border-red-400 bg-red-400/10';
      default: return 'text-blue-400 border-blue-400 bg-blue-400/10';
    }
  };

  // Safely access translations with fallbacks
  const translatedGame = t.games?.[game.titleKey] || {
    title: game.titleKey,
    description: '',
    longDescription: '',
    tags: []
  };
  const genreLabel = t[game.genre] || game.genre;
  const difficultyLabel = t[game.difficulty] || game.difficulty;
  const controls = t.controls?.[game.controlsKey] || [];

  return (
    <div className="min-h-screen cyber-grid">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center mb-4">
          <Button
            onClick={onBack}
            variant="outline"
            className="border-primary text-primary active:bg-primary active:text-black transition-all duration-200 neon-glow touch-target tablet-optimized"
            size="lg"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t.backToGames}
          </Button>
          <LanguageSwitcher />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-4 lg:space-y-6">
            {/* Hero image */}
            <div className="relative h-64 lg:h-96 overflow-hidden rounded-lg">
              <ImageWithFallback
                src={game.image}
                alt={translatedGame.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                <div className="absolute bottom-4 left-4 right-4">
                  <h1 className="text-2xl lg:text-3xl text-white neon-glow mb-2 tablet-optimized">{translatedGame.title}</h1>
                  <p className="text-gray-300 text-base lg:text-lg tablet-optimized">{translatedGame.description}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <Card className="hologram">
              <CardHeader className="pb-3">
                <CardTitle className="text-primary neon-glow tablet-optimized">{t.description}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed tablet-optimized">{translatedGame.longDescription}</p>
              </CardContent>
            </Card>

            {/* Screenshots */}
            <Card className="hologram">
              <CardHeader className="pb-3">
                <CardTitle className="text-primary neon-glow tablet-optimized">{t.screenshots}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 lg:gap-4">
                  {game.screenshots.map((screenshot, index) => (
                    <div key={index} className="relative overflow-hidden rounded-lg touch-target">
                      <ImageWithFallback
                        src={screenshot}
                        alt={`${t.screenshot} ${index + 1}`}
                        className="w-full h-36 lg:h-48 object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Video section */}
            <Card className="hologram">
              <CardHeader>
                <CardTitle className="text-primary neon-glow">{t.gameplay}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-black/50 rounded-lg p-8 text-center border border-primary/30">
                  <Play className="w-16 h-16 text-primary mx-auto mb-4 neon-glow" />
                  <p className="text-muted-foreground tablet-optimized">{t.videoPlaceholder}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 lg:space-y-6">
            {/* Game info */}
            <Card className="hologram">
              <CardHeader className="pb-3">
                <CardTitle className="text-primary neon-glow tablet-optimized">{t.gameInfo}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 lg:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground tablet-optimized">{t.genre}:</span>
                  <Badge variant="secondary" className="bg-secondary/50 text-primary border border-primary/30 tablet-optimized">
                    {genreLabel}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground tablet-optimized">{t.difficulty}:</span>
                  <Badge variant="outline" className={`${getDifficultyColor(game.difficulty)} tablet-optimized`}>
                    {difficultyLabel}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground tablet-optimized">{t.players}:</span>
                  <div className="flex items-center gap-1 text-primary">
                    <Users className="w-4 h-4" />
                    <span className="tablet-optimized">{game.players}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground tablet-optimized">{t.age}:</span>
                  <span className="text-foreground tablet-optimized">{game.ageRating}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground tablet-optimized">{t.rating}:</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-foreground tablet-optimized">4.8</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Controls */}
            <Card className="hologram">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-primary" />
                  <CardTitle className="text-primary neon-glow tablet-optimized">{t.controlsLabel}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 lg:space-y-3">
                  {controls.map((control, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-between p-2 lg:p-3 bg-secondary/30 rounded-lg border border-primary/20"
                    >
                      <span className="text-primary tablet-optimized">{control.name}</span>
                      <span className="text-muted-foreground text-sm lg:text-base tablet-optimized">{control.action}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card className="hologram">
              <CardHeader>
                <CardTitle className="text-primary neon-glow">{t.tags}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {translatedGame.tags.map((tag, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="border-accent text-accent bg-accent/10"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
