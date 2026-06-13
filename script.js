// Movies Search App

const apiKey = `43a59e4c`;
const movieInput = document.getElementById("movie-input");
const searchBtn = document.querySelector(".search-btn");
const resultDisplay = document.querySelector(".movie-result");

searchBtn.addEventListener("click", () => {
  resultDisplay.innerHTML = "";
  const movieName = movieInput.value;
  if (movieName.trim() !== "") {
    fetchMovie(movieName);
  }
});

async function fetchMovie(name) {
  try {
    const res = await fetch(
      `http://www.omdbapi.com/?t=${encodeURIComponent(name)}&apikey=${apiKey}`,
    );
    const data = await res.json();
    if (data.Response === "False") {
      throw new Error(data.Error);
    }
    const { Poster, Title, Year, Genre, imdbRating, Plot, Runtime } = data;
    resultDisplay.innerHTML = `
    <img src="${Poster}" alt="${Title}">
    <div class="movie-details">
        <h2>${Title}</h2>
        <p>Year: ${Year}</p>
        <p>Genre: ${Genre}</p>
        <p>Runtime: ${Runtime}</p>
        <p>IMDb Rating: ${imdbRating}</p>
        <p class="plot">Plot: ${Plot}</p>
    </div>
    `;
  } catch (error) {
    resultDisplay.innerHTML = `<p class="error">${error.message}</p>`;
  }
}
