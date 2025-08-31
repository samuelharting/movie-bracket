// Movie data with proper tournament structure
const MOVIES = {
    "the-proposal": { title: "The Proposal", year: 2009, genre: "Romcom", poster: "images/the-proposal.jpg" },
    "wedding-crashers": { title: "Wedding Crashers", year: 2005, genre: "Comedy", poster: "images/wedding-crashers.jpg" },
    "step-brothers": { title: "Step Brothers", year: 2008, genre: "Comedy", poster: "images/step-brothers.jpg" },
    "50-first-dates": { title: "50 First Dates", year: 2004, genre: "Romcom", poster: "images/50-first-dates.jpg" },
    "bridesmaids": { title: "Bridesmaids", year: 2011, genre: "Comedy", poster: "images/bridesmaids.jpg" },
    "the-other-woman": { title: "The Other Woman", year: 2014, genre: "Romcom", poster: "images/the-other-woman.jpg" },
    "21-jump-street": { title: "21 Jump Street", year: 2012, genre: "Comedy", poster: "images/21-jump-street.jpg" },
    "what-women-want": { title: "What Women Want", year: 2000, genre: "Romcom", poster: "images/what-women-want.jpg" },
    "crazy-stupid-love": { title: "Crazy, Stupid, Love", year: 2011, genre: "Romcom", poster: "images/crazy-stupid-love.jpg" },
    "get-hard": { title: "Get Hard", year: 2015, genre: "Comedy", poster: "images/get-hard.jpg" },
    "old-school": { title: "Old School", year: 2003, genre: "Comedy", poster: "images/old-school.jpg" },
    "the-princess-bride": { title: "The Princess Bride", year: 1987, genre: "Romcom", poster: "images/the-princess-bride.jpg" },
    "horrible-bosses": { title: "Horrible Bosses", year: 2011, genre: "Comedy", poster: "images/horrible-bosses.jpg" },
    "couples-retreat": { title: "Couples Retreat", year: 2009, genre: "Comedy/Romcom", poster: "images/couples-retreat.jpg" },
    "forgetting-sarah-marshall": { title: "Forgetting Sarah Marshall", year: 2008, genre: "Romcom", poster: "images/forgetting-sarah-marshall.jpg" },
    "white-chicks": { title: "White Chicks", year: 2004, genre: "Comedy", poster: "images/white-chicks.jpg" },
    "were-the-millers": { title: "We're the Millers", year: 2013, genre: "Comedy", poster: "images/were-the-millers.jpg" },
    "how-to-lose-a-guy": { title: "How to Lose a Guy in 10 Days", year: 2003, genre: "Romcom", poster: "images/how-to-lose-a-guy-in-10-days.jpg" },
    "just-go-with-it": { title: "Just Go With It", year: 2011, genre: "Romcom", poster: "images/just-go-with-it.jpg" },
    "the-break-up": { title: "The Break-Up", year: 2006, genre: "Romcom", poster: "images/the-break-up.jpg" }
};

// Tournament Structure
const TOURNAMENT_STRUCTURE = {
    // Play-In Round: 8 movies compete for 4 spots (seeds 13-16)
    PLAY_IN_MATCHUPS: [
        ["the-break-up", "the-other-woman"],        // Winner becomes seed 13
        ["couples-retreat", "get-hard"],             // Winner becomes seed 14  
        ["what-women-want", "the-proposal"],         // Winner becomes seed 15
        ["crazy-stupid-love", "just-go-with-it"]    // Winner becomes seed 16
    ],
    
    // Round of 16 seeds 1-12 (automatic byes)
    BYE_SEEDS: [
        "step-brothers",           // Seed 1
        "wedding-crashers",        // Seed 2
        "21-jump-street",          // Seed 3
        "bridesmaids",             // Seed 4
        "old-school",              // Seed 5
        "forgetting-sarah-marshall", // Seed 6
        "how-to-lose-a-guy",       // Seed 7
        "white-chicks",            // Seed 8
        "were-the-millers",        // Seed 9
        "horrible-bosses",         // Seed 10
        "50-first-dates",          // Seed 11
        "the-princess-bride"       // Seed 12
    ],
    
    // Round of 16 bracket pairings (1v16, 8v9, 5v12, etc.)
    R16_PAIRINGS: [
        [1, 16], [8, 9], [5, 12], [4, 13],
        [3, 14], [6, 11], [7, 10], [2, 15]
    ]
};

// Game state
let gameState = {
    currentRoundName: "Play-In",
    currentRoundIndex: 0,
    currentMatch: 1,
    totalMatches: 0,
    currentMatchup: null,
    allRounds: [],
    selectedMovie: null
};

// Tournament rounds structure
const ROUND_NAMES = ["Play-In", "Round of 16", "Quarterfinals", "Semifinals", "Final"];

// Initialize tournament bracket
function initializeTournament() {
    const rounds = [];
    
    // Round 0: Play-In (4 matchups)
    const playInRound = {
        name: "Play-In",
        matchups: TOURNAMENT_STRUCTURE.PLAY_IN_MATCHUPS.map((pair, index) => ({
            id: `playin-${index}`,
            movieA: MOVIES[pair[0]],
            movieB: MOVIES[pair[1]],
            winner: null
        }))
    };
    
    rounds.push(playInRound);
    return rounds;
}

// DOM elements
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    final: document.getElementById('final-screen')
};

const elements = {
    startBtn: document.getElementById('start-btn'),
    restartBtn: document.getElementById('restart-btn'),
    pickBtn: document.getElementById('pick-btn'),
    currentRound: document.getElementById('current-round'),
    currentMatch: document.getElementById('current-match'),
    totalMatches: document.getElementById('total-matches'),
    movieTop: document.getElementById('movie-top'),
    movieBottom: document.getElementById('movie-bottom'),
    posterTop: document.getElementById('poster-top'),
    posterBottom: document.getElementById('poster-bottom'),
    titleTop: document.getElementById('title-top'),
    titleBottom: document.getElementById('title-bottom'),
    yearTop: document.getElementById('year-top'),
    yearBottom: document.getElementById('year-bottom'),
    winnerPoster: document.getElementById('winner-poster'),
    winnerTitle: document.getElementById('winner-title'),
    winnerYear: document.getElementById('winner-year'),
    genreTop: document.getElementById('genre-top'),
    genreBottom: document.getElementById('genre-bottom'),
    winnerGenre: document.getElementById('winner-genre'),
    progressFill: document.getElementById('progress-fill'),
    progressText: document.getElementById('progress-text')
};

// Initialize the app
function init() {
    elements.startBtn.addEventListener('click', startGame);
    elements.restartBtn.addEventListener('click', restartGame);
    elements.pickBtn.addEventListener('click', confirmSelection);
    elements.movieTop.addEventListener('click', () => selectMovie('top'));
    elements.movieBottom.addEventListener('click', () => selectMovie('bottom'));
}

// Start a new game
function startGame() {
    gameState.allRounds = initializeTournament();
    gameState.currentRoundIndex = 0;
    gameState.currentRoundName = "Play-In";
    gameState.currentMatch = 1;
    gameState.totalMatches = gameState.allRounds[0].matchups.length;
    gameState.selectedMovie = null;
    
    showScreen('game');
    showNextMatchup();
}

// Restart the game
function restartGame() {
    showScreen('start');
}

// Show a specific screen
function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

// Show the next matchup
function showNextMatchup() {
    const currentRound = gameState.allRounds[gameState.currentRoundIndex];
    
    // Find the next matchup that hasn't been completed
    const nextMatchup = currentRound.matchups.find(matchup => !matchup.winner);
    
    if (!nextMatchup) {
        // Round is complete, check if tournament is over
        if (gameState.currentRoundIndex === gameState.allRounds.length - 1 && 
            gameState.currentRoundName === "Final") {
            // Tournament complete!
            const finalWinner = currentRound.matchups[0].winner;
            showWinner(finalWinner);
            return;
        }
        
        // Advance to next round
        advanceToNextRound();
        return;
    }
    
    // Set current matchup
    gameState.currentMatchup = nextMatchup;
    gameState.selectedMovie = null;
    
    // Update match counter
    const completedMatchups = currentRound.matchups.filter(m => m.winner).length;
    gameState.currentMatch = completedMatchups + 1;
    
    // Update UI
    updateGameUI();
    displayMovies();
}

// Advance to the next round
function advanceToNextRound() {
    const currentRound = gameState.allRounds[gameState.currentRoundIndex];
    
    // Get winners from current round
    const winners = currentRound.matchups.map(matchup => matchup.winner);
    
    // Build next round
    let nextRound;
    
    if (gameState.currentRoundName === "Play-In") {
        nextRound = buildRoundOf16(winners);
    } else if (gameState.currentRoundName === "Round of 16") {
        nextRound = buildQuarterfinals(winners);
    } else if (gameState.currentRoundName === "Quarterfinals") {
        nextRound = buildSemifinals(winners);
    } else if (gameState.currentRoundName === "Semifinals") {
        nextRound = buildFinal(winners);
    }
    
    if (nextRound) {
        gameState.allRounds.push(nextRound);
        gameState.currentRoundIndex++;
        gameState.currentRoundName = nextRound.name;
        gameState.currentMatch = 1;
        gameState.totalMatches = nextRound.matchups.length;
        
        showNextMatchup();
    }
}

// Build Round of 16 from play-in winners + bye seeds
function buildRoundOf16(playInWinners) {
    const allSeeds = [...TOURNAMENT_STRUCTURE.BYE_SEEDS.map(id => MOVIES[id]), ...playInWinners];
    
    const matchups = TOURNAMENT_STRUCTURE.R16_PAIRINGS.map((pairing, index) => ({
        id: `r16-${index}`,
        movieA: allSeeds[pairing[0] - 1], // Convert 1-based to 0-based index
        movieB: allSeeds[pairing[1] - 1],
        winner: null
    }));
    
    return {
        name: "Round of 16",
        matchups: matchups
    };
}

// Build subsequent rounds from winners
function buildQuarterfinals(winners) {
    return buildRoundFromWinners(winners, "Quarterfinals", "qf");
}

function buildSemifinals(winners) {
    return buildRoundFromWinners(winners, "Semifinals", "sf");
}

function buildFinal(winners) {
    return buildRoundFromWinners(winners, "Final", "final");
}

function buildRoundFromWinners(winners, roundName, prefix) {
    const matchups = [];
    for (let i = 0; i < winners.length; i += 2) {
        matchups.push({
            id: `${prefix}-${i/2}`,
            movieA: winners[i],
            movieB: winners[i + 1],
            winner: null
        });
    }
    
    return {
        name: roundName,
        matchups: matchups
    };
}

// Utility function to shuffle array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Update game UI elements
function updateGameUI() {
    elements.currentRound.textContent = gameState.currentRoundName;
    elements.currentMatch.textContent = gameState.currentMatch;
    elements.totalMatches.textContent = gameState.totalMatches;
    updateProgressBar();
}

// Update progress bar
function updateProgressBar() {
    // Calculate overall tournament progress
    const totalRounds = 5; // Play-In, R16, QF, SF, Final
    const currentRoundProgress = gameState.currentRoundIndex / totalRounds;
    const currentMatchProgress = (gameState.currentMatch - 1) / gameState.totalMatches / totalRounds;
    const totalProgress = (currentRoundProgress + currentMatchProgress) * 100;
    
    elements.progressFill.style.width = totalProgress + '%';
    elements.progressText.textContent = `${gameState.currentRoundName} - ${Math.round(totalProgress)}% Complete`;
}

// Update genre badge
function updateGenreBadge(badgeElement, genre) {
    badgeElement.textContent = genre;
    badgeElement.className = 'genre-badge';
    
    if (genre === 'Comedy') {
        badgeElement.classList.add('genre-comedy');
    } else if (genre === 'Romcom') {
        badgeElement.classList.add('genre-romcom');
    } else if (genre === 'Comedy/Romcom') {
        badgeElement.classList.add('genre-comedy-romcom');
    }
}

// Play click sound effect
function playClickSound() {
    try {
        // Create a simple click sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
        // Silently fail if Web Audio API is not supported
        console.log('Audio not supported');
    }
}

// Create confetti animation
function createConfetti() {
    const colors = ['confetti-1', 'confetti-2', 'confetti-3', 'confetti-4', 'confetti-5', 'confetti-6'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = `confetti ${colors[Math.floor(Math.random() * colors.length)]} confetti-animate`;
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            document.body.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 4000);
        }, i * 20);
    }
}

// Display the current pair of movies
function displayMovies() {
    const currentMatchup = gameState.currentMatchup;
    if (!currentMatchup) return;
    
    const topMovie = currentMatchup.movieA;
    const bottomMovie = currentMatchup.movieB;
    
    // Top movie
    loadPosterImage(elements.posterTop, topMovie.poster, topMovie.title);
    elements.titleTop.textContent = topMovie.title;
    elements.yearTop.textContent = topMovie.year;
    updateGenreBadge(elements.genreTop, topMovie.genre);
    
    // Bottom movie
    loadPosterImage(elements.posterBottom, bottomMovie.poster, bottomMovie.title);
    elements.titleBottom.textContent = bottomMovie.title;
    elements.yearBottom.textContent = bottomMovie.year;
    updateGenreBadge(elements.genreBottom, bottomMovie.genre);
    
    // Clear previous selections
    elements.movieTop.classList.remove('selected');
    elements.movieBottom.classList.remove('selected');
}

// Load poster image (try real image first, fallback to generated)
function loadPosterImage(imgElement, posterPath, movieTitle) {
    if (posterPath) {
        // Try to load real image first
        imgElement.src = posterPath;
        imgElement.onerror = () => {
            // If real image fails, generate one
            generatePosterImage(imgElement, movieTitle);
        };
    } else {
        // No poster path, generate one
        generatePosterImage(imgElement, movieTitle);
    }
}

// Generate a poster image using canvas
function generatePosterImage(imgElement, movieTitle) {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd', '#ff6348', '#32cd32'];
    const color = colors[movieTitle.length % colors.length];
    
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');
    
    // Fill background
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 300, 450);
    
    // Add text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Wrap text if too long
    const words = movieTitle.split(' ');
    const lines = [];
    let currentLine = '';
    
    words.forEach(word => {
        const testLine = currentLine + (currentLine ? ' ' : '') + word;
        if (ctx.measureText(testLine).width > 260) {
            if (currentLine) lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    });
    if (currentLine) lines.push(currentLine);
    
    // Draw lines
    const lineHeight = 30;
    const startY = 225 - (lines.length - 1) * lineHeight / 2;
    lines.forEach((line, index) => {
        ctx.fillText(line, 150, startY + index * lineHeight);
    });
    
    imgElement.src = canvas.toDataURL();
}

// Select a movie (top or bottom) and automatically advance
function selectMovie(position) {
    if (!gameState.currentMatchup) return;
    
    // Play click sound
    playClickSound();
    
    // Clear previous selection
    elements.movieTop.classList.remove('selected');
    elements.movieBottom.classList.remove('selected');
    
    // Select new movie
    if (position === 'top') {
        elements.movieTop.classList.add('selected');
        gameState.selectedMovie = gameState.currentMatchup.movieA;
    } else {
        elements.movieBottom.classList.add('selected');
        gameState.selectedMovie = gameState.currentMatchup.movieB;
    }
    
    // Add visual feedback
    const selectedElement = position === 'top' ? elements.movieTop : elements.movieBottom;
    selectedElement.classList.add('bounce');
    
    // Automatically advance after a brief delay for visual feedback
    setTimeout(() => {
        selectedElement.classList.remove('bounce');
        confirmSelection();
    }, 400);
}

// Confirm the selection and proceed
function confirmSelection() {
    if (!gameState.selectedMovie || !gameState.currentMatchup) {
        return;
    }
    
    // Set the winner for this matchup
    gameState.currentMatchup.winner = gameState.selectedMovie;
    
    // Add transition effect with smoother timing
    const gameScreen = document.getElementById('game-screen');
    gameScreen.classList.add('fade-in');
    setTimeout(() => gameScreen.classList.remove('fade-in'), 300);
    
    // Show next matchup with quicker transition
    setTimeout(() => {
        showNextMatchup();
    }, 150);
}

// Show the final winner
function showWinner(winner) {
    loadPosterImage(elements.winnerPoster, winner.poster, winner.title);
    elements.winnerTitle.textContent = winner.title;
    elements.winnerYear.textContent = winner.year;
    updateGenreBadge(elements.winnerGenre, winner.genre);
    
    showScreen('final');
    
    // Add celebration animation and confetti
    const celebration = document.querySelector('.celebration');
    celebration.classList.add('fade-in');
    createConfetti();
    setTimeout(() => celebration.classList.remove('fade-in'), 500);
}

// Handle poster loading errors (fallback to colored placeholder)
function handlePosterError(img, movieTitle) {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
    const color = colors[movieTitle.length % colors.length];
    
    // Create a simple colored div as fallback instead of external service
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');
    
    // Fill background
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 300, 450);
    
    // Add text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Wrap text if too long
    const words = movieTitle.split(' ');
    const lines = [];
    let currentLine = '';
    
    words.forEach(word => {
        const testLine = currentLine + (currentLine ? ' ' : '') + word;
        if (ctx.measureText(testLine).width > 260) {
            if (currentLine) lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    });
    if (currentLine) lines.push(currentLine);
    
    // Draw lines
    const lineHeight = 30;
    const startY = 225 - (lines.length - 1) * lineHeight / 2;
    lines.forEach((line, index) => {
        ctx.fillText(line, 150, startY + index * lineHeight);
    });
    
    img.src = canvas.toDataURL();
}

// Add error handling for all poster images
document.addEventListener('DOMContentLoaded', () => {
    const posterImages = document.querySelectorAll('.poster-img');
    posterImages.forEach(img => {
        img.addEventListener('error', function() {
            const movieTitle = this.alt || 'Movie';
            handlePosterError(this, movieTitle);
        });
    });
});

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
