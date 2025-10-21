export type Language = 'de' | 'en';

export const translations = {
  de: {
    // Header
    title: 'VR GAMING HUB',
    subtitle: 'Tauchen Sie ein in die Welt der virtuellen Realität. Wählen Sie ein Spiel und erleben Sie unglaubliche Abenteuer!',
    
    // Filters
    filters: 'Filter',
    clearFilters: 'Löschen',
    genre: 'Genre',
    difficulty: 'Schwierigkeit',
    players: 'Spieler',
    age: 'Alter',
    
    // Filter options
    all: 'Alle',
    action: 'Action',
    horror: 'Horror',
    racing: 'Rennen',
    puzzle: 'Puzzle',
    adventure: 'Abenteuer',
    simulator: 'Simulator',
    easy: 'Einfach',
    medium: 'Mittel',
    hardcore: 'Hardcore',
    
    // Game list
    availableGames: 'Verfügbare Spiele',
    noGamesFound: 'Keine Spiele mit den ausgewählten Filtern gefunden',
    clearFiltersButton: 'Filter löschen',
    
    // Game details
    backToGames: 'Zurück zu den Spielen',
    description: 'Beschreibung',
    screenshots: 'Screenshots',
    screenshot: 'Screenshot',
    gameplay: 'Gameplay',
    videoPlaceholder: 'Gameplay-Video wird im VR-Modus verfügbar sein',
    gameInfo: 'Spielinformationen',
    controlsLabel: 'Steuerung',
    tags: 'Tags',
    rating: 'Bewertung',
    durationLabel: 'Dauer',
    minutes: 'Min',
    
    // Footer
    footerText: 'VR Gaming Hub',
    
    // Games
    games: {
      cyberArena: {
        title: 'Cyber Arena VR',
        description: 'Tauchen Sie ein in die Welt des E-Sports der Zukunft mit Neon-Effekten',
        longDescription: 'Cyber Arena VR ist ein revolutionäres Spiel, das Sie in die Welt des E-Sports der Zukunft versetzt. Kämpfen Sie in Neon-Arenen mit futuristischen Waffen und Technologien. Das Spiel unterstützt Mehrspieler-Kämpfe mit bis zu 8 Spielern gleichzeitig.',
        tags: ['Multiplayer', 'PvP', 'Neon', 'Zukunft'],
      },
      quantumHorror: {
        title: 'Quantum Horror',
        description: 'Horror-Abenteuer in parallelen Realitäten',
        longDescription: 'Quantum Horror taucht Sie in eine Welt des Schreckens ein, in der sich die Realität ständig verändert. Erkunden Sie dunkle Korridore, lösen Sie Rätsel und versuchen Sie, in einer Welt zu überleben, in der die Gesetze der Physik nicht gelten. Nur für die mutigsten Spieler!',
        tags: ['Einzelspieler', 'Gruselig', 'Atmosphärisch', 'Rätsel'],
      },
      speedRacer: {
        title: 'Speed Racer VR',
        description: 'Rennen auf futuristischen Strecken mit unglaublicher Geschwindigkeit',
        longDescription: 'Speed Racer VR bietet die aufregendsten Rennen in der virtuellen Realität. Rasen Sie mit Lichtgeschwindigkeit über futuristische Strecken, nutzen Sie Boost und Spezialfähigkeiten. Treten Sie in Multiplayer-Rennen gegen Freunde an!',
        tags: ['Multiplayer', 'Geschwindigkeit', 'Wettbewerb', 'Adrenalin'],
      },
      mindPuzzle: {
        title: 'Mind Puzzle VR',
        description: 'Rätsel im dreidimensionalen Raum zum Gehirntraining',
        longDescription: 'Mind Puzzle VR ist eine Sammlung intelligenter Rätsel, die speziell für die virtuelle Realität entwickelt wurden. Lösen Sie komplexe räumliche Aufgaben, trainieren Sie Logik und genießen Sie schöne Grafiken. Perfekt für den Familienurlaub.',
        tags: ['Familie', 'Lernspiel', 'Entspannend', 'Logik'],
      },
    },
    
    // Controls
    controls: {
      cyberArena: [
        { name: 'Abzug', action: 'Schießen' },
        { name: 'Griff', action: 'Waffe nehmen' },
        { name: 'Joystick', action: 'Bewegung' },
        { name: 'Taste A', action: 'Springen' },
        { name: 'Taste B', action: 'Ducken' },
      ],
      quantumHorror: [
        { name: 'Abzug', action: 'Interaktion' },
        { name: 'Griff', action: 'Gegenstand nehmen' },
        { name: 'Joystick', action: 'Bewegung' },
        { name: 'Taste X', action: 'Taschenlampe' },
      ],
      speedRacer: [
        { name: 'Rechter Abzug', action: 'Gas' },
        { name: 'Linker Abzug', action: 'Bremse' },
        { name: 'Joystick', action: 'Lenken' },
        { name: 'Taste A', action: 'Boost' },
        { name: 'Taste B', action: 'Spezialfähigkeit' },
      ],
      mindPuzzle: [
        { name: 'Griff', action: 'Objekt nehmen' },
        { name: 'Abzug', action: 'Auswählen' },
        { name: 'Joystick', action: 'Kamera drehen' },
        { name: 'Taste Y', action: 'Hinweis' },
      ],
    },
  },
  en: {
    // Header
    title: 'VR GAMING HUB',
    subtitle: 'Immerse yourself in the world of virtual reality. Choose a game and dive into incredible adventures!',
    
    // Filters
    filters: 'Filters',
    clearFilters: 'Clear',
    genre: 'Genre',
    difficulty: 'Difficulty',
    players: 'Players',
    age: 'Age',
    
    // Filter options
    all: 'All',
    action: 'Action',
    horror: 'Horror',
    racing: 'Racing',
    puzzle: 'Puzzle',
    adventure: 'Adventure',
    simulator: 'Simulator',
    easy: 'Easy',
    medium: 'Medium',
    hardcore: 'Hardcore',
    
    // Game list
    availableGames: 'Available Games',
    noGamesFound: 'No games found with selected filters',
    clearFiltersButton: 'Clear filters',
    
    // Game details
    backToGames: 'Back to games',
    description: 'Description',
    screenshots: 'Screenshots',
    screenshot: 'Screenshot',
    gameplay: 'Gameplay',
    videoPlaceholder: 'Gameplay video will be available in VR mode',
    gameInfo: 'Game Information',
    controlsLabel: 'Controls',
    tags: 'Tags',
    rating: 'Rating',
    durationLabel: 'Duration',
    minutes: 'min',
    
    // Footer
    footerText: 'VR Gaming Hub',
    
    // Games
    games: {
      cyberArena: {
        title: 'Cyber Arena VR',
        description: 'Dive into the world of future esports with neon effects',
        longDescription: 'Cyber Arena VR is a revolutionary game that transports you to the world of future esports. Fight in neon arenas using futuristic weapons and technologies. The game supports multiplayer battles with up to 8 players simultaneously.',
        tags: ['Multiplayer', 'PvP', 'Neon', 'Future'],
      },
      quantumHorror: {
        title: 'Quantum Horror',
        description: 'Horror adventure in parallel realities',
        longDescription: 'Quantum Horror immerses you in a world of terror where reality constantly shifts. Explore dark corridors, solve puzzles, and try to survive in a world where the laws of physics don\'t apply. Only for the bravest players!',
        tags: ['Single-player', 'Scary', 'Atmospheric', 'Puzzles'],
      },
      speedRacer: {
        title: 'Speed Racer VR',
        description: 'Racing on futuristic tracks at incredible speeds',
        longDescription: 'Speed Racer VR offers the most exciting racing in virtual reality. Race at the speed of light on futuristic tracks, use boost and special abilities. Compete with friends in multiplayer races!',
        tags: ['Multiplayer', 'Speed', 'Competition', 'Adrenaline'],
      },
      mindPuzzle: {
        title: 'Mind Puzzle VR',
        description: 'Puzzles in three-dimensional space for brain training',
        longDescription: 'Mind Puzzle VR is a collection of smart puzzles designed specifically for virtual reality. Solve complex spatial tasks, train logic, and enjoy beautiful graphics. Perfect for family entertainment.',
        tags: ['Family', 'Educational', 'Relaxing', 'Logic'],
      },
    },
    
    // Controls
    controls: {
      cyberArena: [
        { name: 'Trigger', action: 'Shoot' },
        { name: 'Grip', action: 'Grab weapon' },
        { name: 'Joystick', action: 'Move' },
        { name: 'Button A', action: 'Jump' },
        { name: 'Button B', action: 'Crouch' },
      ],
      quantumHorror: [
        { name: 'Trigger', action: 'Interact' },
        { name: 'Grip', action: 'Take item' },
        { name: 'Joystick', action: 'Move' },
        { name: 'Button X', action: 'Flashlight' },
      ],
      speedRacer: [
        { name: 'Right Trigger', action: 'Gas' },
        { name: 'Left Trigger', action: 'Brake' },
        { name: 'Joystick', action: 'Turn' },
        { name: 'Button A', action: 'Boost' },
        { name: 'Button B', action: 'Special ability' },
      ],
      mindPuzzle: [
        { name: 'Grip', action: 'Take object' },
        { name: 'Trigger', action: 'Select' },
        { name: 'Joystick', action: 'Rotate camera' },
        { name: 'Button Y', action: 'Hint' },
      ],
    },
  },
};

export type Translations = typeof translations.de;
