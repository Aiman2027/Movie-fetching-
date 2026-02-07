const API_URL = "http://www.omdbapi.com/?apikey=bde95f78";
console.log("favorites div:", document.getElementById("favorites"));

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieResults = document.getElementById("movieResults");
const favoriteResults = document.getElementById("favorites");

// Favorites array (localStorage se load)
let favoriteMovies = JSON.parse(localStorage.getItem("favorites")) || [];

// Fetch Movies
async function fetchMovies(query) {
  try {
    const response = await fetch(`${API_URL}&s=${query}`);
    const data = await response.json();

    if (data.Response === "True") {
      displayMovies(data.Search);
    } else {
      movieResults.innerHTML = "<p>No movies found</p>";
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

// Display Movies
function displayMovies(movies) {
  const favoriteResults = document.getElementById("favorites");
  if (!favoriteResults) return;
  movieResults.innerHTML = "";

  movies.forEach((movie) => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    movieCard.innerHTML = `
      <img src="${movie.Poster}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
      <button onclick="addToFavorites(
        '${movie.imdbID}',
        \`${movie.Title}\`,
        '${movie.Poster}',
        '${movie.Year}'
      )">
        Add to Favorites
      </button>
    `;

    movieResults.append(movieCard);
  });
}

// Add to Favorites
function addToFavorites(id, title, poster, year) {
  if (!favoriteMovies.some(movie => movie.id === id)) {
    favoriteMovies.push({ id, title, poster, year });
    localStorage.setItem("favorites", JSON.stringify(favoriteMovies));
    displayFavorites();
  }
}

// Display Favorites
function displayFavorites() {
  favoriteResults.innerHTML = "";

  favoriteMovies.forEach((movie) => {
    const favoriteCard = document.createElement("div");
    favoriteCard.classList.add("movie-card");

    favoriteCard.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>${movie.year}</p>
      <button onclick="removeFromFavorites('${movie.id}')">
        Remove
      </button>
    `;

    favoriteResults.append(favoriteCard);
  });
}

// Remove from Favorites
function removeFromFavorites(id) {
  favoriteMovies = favoriteMovies.filter(movie => movie.id !== id);
  localStorage.setItem("favorites", JSON.stringify(favoriteMovies));
  displayFavorites();
}

// Search Button
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    fetchMovies(query);
  }
});

// Page load par favorites dikhao
displayFavorites();
