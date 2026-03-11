const apikey = "cf01ba31329cb25598d93d2f77489985";
const btn = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");
const card = document.getElementById("weatherCard");
const error = document.getElementById("errorMsg");

btn.addEventListener("click", searchWeather);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchWeather();
});

async function searchWeather() {
  const city = input.value.trim();

  if (!city) {
    showError("Please enter a city name");
    return;
  }

  btn.disabled = true;
  btn.style.opacity = "0.6";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      showError(`Error: ${response.status} - Unable to fetch weather`);
      return;
    }

    const data = await response.json();

    if (data.cod === "404") {
      showError("City or Country does not exist");
      return;
    }

    displayWeather(data);
    input.value = "";
  } catch (error) {
    console.error(error);
    showError("Unable to fetch weather. Check your connection.");
  } finally {
    btn.disabled = false;
    btn.style.opacity = "1";
  }
}

function displayWeather(data) {
  error.classList.add("hidden");
  document.querySelector(".city").innerText =
    data.name + (data.sys?.country ? `, ${data.sys.country}` : "");
  document.querySelector(".temp").innerText = Math.round(data.main.temp) + "°C";
  document.querySelector(".desc").innerText = data.weather[0].description;
  document.querySelector(".humidity").innerText =
    "Humidity:  " + data.main.humidity + "%";
  document.querySelector(".wind").innerText =
    "Wind:  " + data.wind.speed + " km/h";
  document.querySelector(".icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  document.querySelector(".icon").alt = data.weather[0].main;
  card.classList.remove("hidden");
}

function showError(message) {
  card.classList.add("hidden");
  error.innerText = message;
  error.classList.remove("hidden");
}
