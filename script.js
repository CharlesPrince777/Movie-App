// Movies Search App
import { themeSwitcher, switchTheme } from "./theme-toggle.js";
import { searchMovie } from "./search-function.js";
import { resultDisplay, displayMovie, displayError } from "./display.js";

const movieInput = document.getElementById("movie-input");
const searchBtn = document.querySelector(".search-btn");
const loaderAnimation = document.querySelector(".spinner");

themeSwitcher.addEventListener("click", switchTheme);

searchBtn.addEventListener("click", async () => {
  const title = movieInput.value;
  if (title !== "") {
    resultDisplay.innerHTML = "";
    loading();
    try {
      const data = await searchMovie(title);
      if (data.Response === "False") {
        throw new Error();
      }
      displayMovie(data);
    } catch (error) {
      displayError();
    } finally {
      stopLoading();
    }
  }

  movieInput.value = "";
});

function loading() {
  loaderAnimation.classList.remove("hidden");
}

function stopLoading() {
  loaderAnimation.classList.add("hidden");
}
