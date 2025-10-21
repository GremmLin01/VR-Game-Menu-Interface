import React from "react";
import { useState, useMemo, useEffect } from "react";
import { GameCard } from "./components/GameCard";
import { FilterPanel } from "./components/FilterPanel";
import { GameDetails } from "./components/GameDetails";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { games } from "./data/games";
import { Game, Genre, Difficulty } from "./types/game";
import { Gamepad2 } from "lucide-react";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";

function AppContent() {
    const { t } = useLanguage();
    const [selectedGame, setSelectedGame] = useState<Game | null>(null);
    const [selectedGenre, setSelectedGenre] = useState<Genre | 'all'>('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
    const [selectedPlayers, setSelectedPlayers] = useState('all');
    const [selectedAge, setSelectedAge] = useState('all');

    const filteredGames = useMemo(() => {
        return games.filter((game) => {
            const matchesGenre =
                selectedGenre === 'all' || game.genre === selectedGenre;
            const matchesDifficulty =
                selectedDifficulty === 'all' ||
                game.difficulty === selectedDifficulty;
            const matchesPlayers =
                selectedPlayers === 'all' ||
                game.players.includes(selectedPlayers);
            const matchesAge =
                selectedAge === 'all' || game.ageRating === selectedAge;

            return (
                matchesGenre &&
                matchesDifficulty &&
                matchesPlayers &&
                matchesAge
            );
        });
    }, [
        selectedGenre,
        selectedDifficulty,
        selectedPlayers,
        selectedAge,
    ]);

    const clearFilters = () => {
        setSelectedGenre('all');
        setSelectedDifficulty('all');
        setSelectedPlayers('all');
        setSelectedAge('all');
    };

    // Render game details page if a game is selected
    if (selectedGame) {
        return (
            <GameDetails
                game={selectedGame}
                onBack={() => setSelectedGame(null)}
            />
        );
    }

    // Otherwise render the main game list

    return (
        <div className="min-h-screen cyber-grid">
            <div className="container mx-auto px-6 py-4">
                {/* Language Switcher */}
                <div className="flex justify-end mb-4">
                    <LanguageSwitcher />
                </div>

                {/* Header */}
                <div className="text-center mb-6">
                    <div className="flex items-center justify-center gap-4 mb-3">
                        <Gamepad2 className="w-10 h-10 text-primary neon-glow" />
                        <h1 className="text-3xl lg:text-4xl text-primary neon-glow tablet-optimized">
                            {t.title}
                        </h1>
                        <Gamepad2 className="w-10 h-10 text-accent neon-glow" />
                    </div>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto tablet-optimized">
                        {t.subtitle}
                    </p>
                </div>

                {/* Filters */}
                <FilterPanel
                    selectedGenre={selectedGenre}
                    selectedDifficulty={selectedDifficulty}
                    selectedPlayers={selectedPlayers}
                    selectedAge={selectedAge}
                    onGenreChange={setSelectedGenre}
                    onDifficultyChange={setSelectedDifficulty}
                    onPlayersChange={setSelectedPlayers}
                    onAgeChange={setSelectedAge}
                    onClearFilters={clearFilters}
                />

                {/* Games grid */}
                <div className="mb-6">
                    <h2 className="text-xl lg:text-2xl text-primary neon-glow mb-4 tablet-optimized">
                        {t.availableGames} ({filteredGames.length})
                    </h2>

                    {filteredGames.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-muted-foreground text-lg mb-4 tablet-optimized">
                                {t.noGamesFound}
                            </div>
                            <button
                                onClick={clearFilters}
                                className="text-primary active:text-accent transition-colors touch-target bg-primary/10 px-6 py-3 rounded-lg border border-primary/30"
                            >
                                {t.clearFiltersButton}
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                            {filteredGames.map((game) => (
                                <GameCard
                                    key={game.id}
                                    game={game}
                                    onClick={() => setSelectedGame(game)}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="text-center mt-8 pt-6 border-t border-primary/20">
                    <p className="text-muted-foreground tablet-optimized">
                        <span className="text-primary neon-glow">
                            Varpoint
                        </span>{" "}
                        - {t.footerText}
                    </p>
                </div>
            </div>
        </div>
    );
}
export default AppContent;

