const API_KEY = `43a59e4c`;

export async function searchMovie(movie) {
  const response = await fetch(
    `https://www.omdbapi.com/?t=${encodeURIComponent(movie)}&apikey=${API_KEY}`,
  );
  return response.json();
}
