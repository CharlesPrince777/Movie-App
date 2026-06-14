const resultDisplay = document.querySelector(".movie-result");

function displayMovie(movie) {
  const { Poster, Title, Year, Genre, imdbRating, Plot, Runtime } = movie;
  const poster = Poster !== "N/A" ? Poster : "/image/poster-unavailable.jpg";
  resultDisplay.innerHTML = `
    <img src="${poster}" alt="${Title}">
    <div class="movie-details">
        <h2>${Title}</h2>
        <p>Year: ${Year}</p>
        <p>Genre: ${Genre}</p>
        <p>Runtime: ${Runtime}</p>
        <p>IMDb Rating: ${imdbRating}</p>
        <p class="plot">Plot: ${Plot}</p>
    </div>
    `;
}

function displayError() {
  resultDisplay.innerHTML = `<img src="/image/404-error.png" class="error-image"></img>`;
}

export { resultDisplay, displayMovie, displayError };
