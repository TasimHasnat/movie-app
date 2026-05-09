// Mock Data to simulate API response without CORS issues on local file://
const mockMovieData = [
  {
    "id": "1",
    "title": "Inception",
    "year": "2010",
    "rating": "8.8",
    "genre": ["Action", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/811OmqtO0ETLSyAKTEQeBvLXb9h.jpg",
    "plot": "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster."
  },
  {
    "id": "2",
    "title": "The Dark Knight",
    "year": "2008",
    "rating": "9.0",
    "genre": ["Action", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "plot": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice."
  },
  {
    "id": "3",
    "title": "Interstellar",
    "year": "2014",
    "rating": "8.6",
    "genre": ["Action", "Sci-Fi", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/gEU2QlsUUHXjNpeubpGssUiY2I6.jpg",
    "plot": "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage."
  },
  {
    "id": "4",
    "title": "Parasite",
    "year": "2019",
    "rating": "8.5",
    "genre": ["Comedy", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "plot": "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident."
  },
  {
    "id": "5",
    "title": "Dune",
    "year": "2021",
    "rating": "8.0",
    "genre": ["Action", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    "plot": "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people."
  },
  {
    "id": "6",
    "title": "Get Out",
    "year": "2017",
    "rating": "7.7",
    "genre": ["Horror", "Mystery"],
    "poster": "https://image.tmdb.org/t/p/w500/tFXcEccSQAmRoIdcgGOSNN2x8x.jpg",
    "plot": "Chris and his girlfriend Rose go upstate to visit her parents for the weekend. At first, Chris reads the family's overly accommodating behavior as nervous attempts to deal with their daughter's interracial relationship, but as the weekend progresses, a series of increasingly disturbing discoveries lead him to a truth that he never could have imagined."
  },
  {
    "id": "7",
    "title": "Knives Out",
    "year": "2019",
    "rating": "7.9",
    "genre": ["Comedy", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/pThyQovXQrwVmX9VNfDGUllqgNa.jpg",
    "plot": "When renowned crime novelist Harlan Thrombey is found dead at his estate just after his 85th birthday, the inquisitive and debonair Detective Benoit Blanc is mysteriously enlisted to investigate."
  },
  {
    "id": "8",
    "title": "Spider-Man: Into the Spider-Verse",
    "year": "2018",
    "rating": "8.4",
    "genre": ["Action", "Comedy", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    "plot": "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities."
  },
  {
    "id": "9",
    "title": "A Quiet Place",
    "year": "2018",
    "rating": "7.5",
    "genre": ["Horror", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    "plot": "A family is forced to live in silence while hiding from creatures that hunt by sound."
  },
  {
    "id": "10",
    "title": "Mad Max: Fury Road",
    "year": "2015",
    "rating": "8.1",
    "genre": ["Action", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/hA2ple9q4cbBUGmVG3bHIuA8Uj0.jpg",
    "plot": "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life."
  },
  {
    "id": "11",
    "title": "The Truman Show",
    "year": "1998",
    "rating": "8.2",
    "genre": ["Comedy", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/vuza0WqY239yBFOadqZzABHFs07.jpg",
    "plot": "An insurance salesman discovers his whole life is actually a reality TV show."
  },
  {
    "id": "12",
    "title": "Avengers: Endgame",
    "year": "2019",
    "rating": "8.4",
    "genre": ["Action", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    "plot": "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe."
  },
  {
    "id": "13",
    "title": "Joker",
    "year": "2019",
    "rating": "8.4",
    "genre": ["Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    "plot": "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City while becoming an infamous psychopathic crime figure."
  },
  {
    "id": "14",
    "title": "The Matrix",
    "year": "1999",
    "rating": "8.7",
    "genre": ["Action", "Sci-Fi"],
    "poster": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    "plot": "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence."
  },
  {
    "id": "15",
    "title": "Coco",
    "year": "2017",
    "rating": "8.4",
    "genre": ["Comedy", "Animation"],
    "poster": "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    "plot": "Aspiring musician Miguel, confronted with his family's ancestral ban on music, enters the Land of the Dead to find his great-great-grandfather, a legendary singer."
  },
  {
    "id": "16",
    "title": "Gladiator",
    "year": "2000",
    "rating": "8.5",
    "genre": ["Action", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    "plot": "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery."
  },
  {
    "id": "17",
    "title": "The Silence of the Lambs",
    "year": "1991",
    "rating": "8.6",
    "genre": ["Drama", "Horror"],
    "poster": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    "plot": "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims."
  },
  {
    "id": "18",
    "title": "Deadpool",
    "year": "2016",
    "rating": "8.0",
    "genre": ["Action", "Comedy"],
    "poster": "https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pI5N.jpg",
    "plot": "A wisecracking mercenary gets experimented on and becomes immortal but ugly, and sets out to track down the man who ruined his looks."
  },
  {
    "id": "19",
    "title": "The Lord of the Rings: The Fellowship of the Ring",
    "year": "2001",
    "rating": "8.8",
    "genre": ["Action", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    "plot": "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron."
  },
  {
    "id": "20",
    "title": "The Wolf of Wall Street",
    "year": "2013",
    "rating": "8.2",
    "genre": ["Comedy", "Drama"],
    "poster": "https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
    "plot": "Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high life to his fall involving crime, corruption and the federal government."
  }
];

// DOM Elements
const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilters = document.getElementById('categoryFilters');
const sectionTitle = document.getElementById('sectionTitle');
const loadingSpinner = document.getElementById('loadingSpinner');
const noResults = document.getElementById('noResults');

const watchlistToggleBtn = document.getElementById('watchlistToggleBtn');
const watchlistCount = document.getElementById('watchlistCount');
const themeToggleBtn = document.getElementById('themeToggleBtn');

const movieModal = document.getElementById('movieModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalBody = document.getElementById('modalBody');
const toast = document.getElementById('toast');

// State
let allMovies = [];
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
let currentCategory = 'All';
let isShowingWatchlist = false;

// Initialize
async function init() {
    initTheme();
    updateWatchlistCount();
    setupEventListeners();
    await fetchMovies();
}

// Fetch Movies Data
async function fetchMovies() {
    showLoading(true);
    try {
        // Simulating API delay and fetch
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Use the mockData to avoid CORS issues when running locally
        allMovies = [...mockMovieData];
        
        renderMovies(allMovies);
    } catch (error) {
        console.error('Error loading movies:', error);
        movieGrid.innerHTML = `<p class="message" style="color:var(--accent);">Error loading movies. Please try again later.</p>`;
    } finally {
        showLoading(false);
    }
}

// Render Movies
function renderMovies(movies) {
    movieGrid.innerHTML = '';
    
    if (movies.length === 0) {
        movieGrid.classList.add('hidden');
        noResults.classList.remove('hidden');
        return;
    }
    
    movieGrid.classList.remove('hidden');
    noResults.classList.add('hidden');

    movies.forEach(movie => {
        const isInWatchlist = watchlist.some(m => m.id === movie.id);
        
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.innerHTML = `
            <div class="card-image-wrapper" onclick="openModal('${movie.id}')">
                <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
                <div class="rating-badge">⭐ ${movie.rating}</div>
            </div>
            <button class="watchlist-btn ${isInWatchlist ? 'in-watchlist' : ''}" 
                    onclick="toggleWatchlist(event, '${movie.id}')"
                    aria-label="${isInWatchlist ? 'Remove from' : 'Add to'} watchlist">
                ${isInWatchlist ? '❤️' : '🤍'}
            </button>
            <div class="card-info" onclick="openModal('${movie.id}')">
                <h3 class="card-title">${movie.title}</h3>
                <div class="card-meta">
                    <span>${movie.year}</span>
                    <span>${movie.genre[0]}</span>
                </div>
            </div>
        `;
        movieGrid.appendChild(card);
    });
}

// Event Listeners
function setupEventListeners() {
    // Search
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    searchInput.addEventListener('input', () => {
        if (searchInput.value === '') handleSearch();
    });

    // Categories
    categoryFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Remove active from all
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            // Add active to clicked
            e.target.classList.add('active');
            
            currentCategory = e.target.getAttribute('data-genre');
            isShowingWatchlist = false;
            watchlistToggleBtn.classList.remove('active');
            
            filterMovies();
        }
    });

    // Watchlist Toggle
    watchlistToggleBtn.addEventListener('click', () => {
        isShowingWatchlist = !isShowingWatchlist;
        
        if (isShowingWatchlist) {
            watchlistToggleBtn.classList.add('active');
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            sectionTitle.textContent = 'My Watchlist';
            renderMovies(watchlist);
            if (watchlist.length === 0) {
                movieGrid.classList.add('hidden');
                noResults.classList.remove('hidden');
                noResults.querySelector('h3').textContent = 'Your watchlist is empty';
                noResults.querySelector('p').textContent = 'Explore movies and click the heart icon to add them here.';
            }
        } else {
            watchlistToggleBtn.classList.remove('active');
            document.querySelector('.filter-btn[data-genre="All"]').classList.add('active');
            currentCategory = 'All';
            sectionTitle.textContent = 'Trending Movies';
            noResults.querySelector('h3').textContent = 'No movies found';
            noResults.querySelector('p').textContent = 'Try searching for another title or selecting a different category.';
            renderMovies(allMovies);
        }
    });

    // Theme Toggle
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Modal Close
    closeModalBtn.addEventListener('click', closeModal);
    movieModal.addEventListener('click', (e) => {
        if (e.target === movieModal) closeModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !movieModal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

// Logic
function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    isShowingWatchlist = false;
    watchlistToggleBtn.classList.remove('active');
    
    if (query === '') {
        sectionTitle.textContent = currentCategory === 'All' ? 'Trending Movies' : `${currentCategory} Movies`;
        filterMovies();
        return;
    }

    sectionTitle.textContent = `Search Results for "${query}"`;
    
    const results = allMovies.filter(movie => 
        movie.title.toLowerCase().includes(query)
    );
    
    renderMovies(results);
}

function filterMovies() {
    searchInput.value = '';
    sectionTitle.textContent = currentCategory === 'All' ? 'Trending Movies' : `${currentCategory} Movies`;
    
    if (currentCategory === 'All') {
        renderMovies(allMovies);
        return;
    }
    
    const results = allMovies.filter(movie => movie.genre.includes(currentCategory));
    renderMovies(results);
}

function toggleWatchlist(event, movieId) {
    event.stopPropagation(); // Prevent modal opening
    
    const movie = allMovies.find(m => m.id === movieId);
    if (!movie) return;

    const index = watchlist.findIndex(m => m.id === movieId);
    const btn = event.currentTarget;
    
    if (index === -1) {
        // Add
        watchlist.push(movie);
        btn.classList.add('in-watchlist');
        btn.textContent = '❤️';
        showToast('Added to Watchlist!', '✅');
    } else {
        // Remove
        watchlist.splice(index, 1);
        btn.classList.remove('in-watchlist');
        btn.textContent = '🤍';
        showToast('Removed from Watchlist', 'ℹ️');
        
        // If currently viewing watchlist, re-render
        if (isShowingWatchlist) {
            renderMovies(watchlist);
            if (watchlist.length === 0) {
                 sectionTitle.textContent = 'Your watchlist is empty';
                 movieGrid.classList.add('hidden');
                 noResults.classList.remove('hidden');
            }
        }
    }
    
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    updateWatchlistCount();
    
    // Update modal button if modal is open for this movie
    const modalAddBtn = document.getElementById('modalAddBtn');
    if (modalAddBtn && !movieModal.classList.contains('hidden')) {
        updateModalWatchlistBtn(movieId);
    }
}

function updateWatchlistCount() {
    watchlistCount.textContent = watchlist.length;
}

// Modal Functions
function openModal(movieId) {
    const movie = allMovies.find(m => m.id === movieId);
    if (!movie) return;

    const isInWatchlist = watchlist.some(m => m.id === movieId);
    
    const genresHtml = movie.genre.map(g => `<span class="modal-genre">${g}</span>`).join('');

    modalBody.innerHTML = `
        <div class="modal-hero" style="background-image: url('${movie.poster}')"></div>
        <div class="modal-details">
            <h2 class="modal-title">${movie.title}</h2>
            <div class="modal-meta">
                <span>⭐ ${movie.rating}</span>
                <span>📅 ${movie.year}</span>
            </div>
            <div class="modal-genres">
                ${genresHtml}
            </div>
            <p class="modal-plot">${movie.plot}</p>
            <div class="modal-actions">
                <button class="modal-btn btn-primary" id="modalAddBtn" onclick="toggleWatchlistFromModal('${movie.id}')">
                    <span class="icon">${isInWatchlist ? '❤️' : '🤍'}</span> 
                    <span class="text">${isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}</span>
                </button>
            </div>
        </div>
    `;

    movieModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Global function to attach to modal button
window.toggleWatchlistFromModal = function(movieId) {
    // Find the original card button and trigger its logic to keep everything in sync
    const movie = allMovies.find(m => m.id === movieId);
    if (!movie) return;
    
    const index = watchlist.findIndex(m => m.id === movieId);
    if (index === -1) {
        watchlist.push(movie);
        showToast('Added to Watchlist!', '✅');
    } else {
        watchlist.splice(index, 1);
        showToast('Removed from Watchlist', 'ℹ️');
        if (isShowingWatchlist) {
            renderMovies(watchlist);
            if (watchlist.length === 0) {
                 movieGrid.classList.add('hidden');
                 noResults.classList.remove('hidden');
            }
        }
    }
    
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    updateWatchlistCount();
    updateModalWatchlistBtn(movieId);
    
    // Update the grid if not showing watchlist
    if (!isShowingWatchlist && searchInput.value === '') {
        filterMovies(); // Re-render grid to update heart icons
    } else if (!isShowingWatchlist && searchInput.value !== '') {
        handleSearch();
    }
};

function updateModalWatchlistBtn(movieId) {
    const modalAddBtn = document.getElementById('modalAddBtn');
    if (!modalAddBtn) return;
    
    const isInWatchlist = watchlist.some(m => m.id === movieId);
    modalAddBtn.innerHTML = `
        <span class="icon">${isInWatchlist ? '❤️' : '🤍'}</span> 
        <span class="text">${isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}</span>
    `;
}

function closeModal() {
    movieModal.classList.add('hidden');
    document.body.style.overflow = '';
}

// UI Helpers
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
        movieGrid.classList.add('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
        movieGrid.classList.remove('hidden');
    }
}

function showToast(message, icon) {
    document.getElementById('toastMessage').textContent = message;
    document.getElementById('toastIcon').textContent = icon;
    
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = '☀️';
    } else {
        themeToggleBtn.textContent = '🌙';
    }
}

function toggleTheme() {
    const html = document.documentElement;
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = '🌙';
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = '☀️';
    }
}

// Run
document.addEventListener('DOMContentLoaded', init);
