let isCelsius = true;
const sampleWeather = {
  current: {
    city: "Bengaluru",
    country: "India",
    temperature: 24,
    feelsLike: 22,
    condition: "sunny",
    humidity: 24,
    windSpeed: 5,
  },
  daily: [
    { day: "Monday", condition: "sunny", maxTemp: 26, minTemp: 18 },
    { day: "Tuesday", condition: "sunny", maxTemp: 27, minTemp: 19 },
    { day: "Wednesday", condition: "cloudy", maxTemp: 25, minTemp: 18 },
    { day: "Thursday", condition: "rainy", maxTemp: 23, minTemp: 15 },
    { day: "Friday", condition: "cloudy", maxTemp: 26, minTemp: 19 },
    { day: "Saturday", condition: "rainy", maxTemp: 24, minTemp: 17 },
    { day: "Sunday", condition: "rainy", maxTemp: 23, minTemp: 17 },
  ],
};
const cityWeatherData = {
  bengaluru: sampleWeather,

  hyderabad: {
    current: {
      city: "Hyderabad",
      country: "India",
      temperature: 30,
      feelsLike: 32,
      condition: "cloudy",
      humidity: 35,
      windSpeed: 8,
    },
    daily: [
      { day: "Monday", condition: "sunny", maxTemp: 32, minTemp: 24 },
      { day: "Tuesday", condition: "cloudy", maxTemp: 30, minTemp: 23 },
      { day: "Wednesday", condition: "rainy", maxTemp: 28, minTemp: 22 },
      { day: "Thursday", condition: "sunny", maxTemp: 33, minTemp: 25 },
      { day: "Friday", condition: "cloudy", maxTemp: 31, minTemp: 24 },
      { day: "Saturday", condition: "rainy", maxTemp: 29, minTemp: 22 },
      { day: "Sunday", condition: "sunny", maxTemp: 34, minTemp: 25 },
    ],
  },
};
let currentWeatherData = sampleWeather;
const currentWeatherCard = document.getElementById("current-weather-card");

function renderCurrent(data) {
  const cityElement = document.getElementById("city-name");
  cityElement.textContent = data.city;
  const tempElement = document.getElementById("temperature");
  tempElement.textContent = formatTemperature(data.temperature);
  const condElement = document.getElementById("condition");
  condElement.textContent =
    getWeatherEmoji(data.condition) + " " + data.condition;
  const feelsLikeElement = document.getElementById("feels-like");
  feelsLikeElement.textContent =
    "Feels like " + formatTemperature(data.feelsLike);
  const humidityElement = document.getElementById("humidity");
  humidityElement.textContent = "Humidity: " + data.humidity + "%";

  const windElement = document.getElementById("wind-speed");
  windElement.textContent = "Wind: " + data.windSpeed + " Km/h";
  updateBackground(data.condition);
}
renderCurrent(sampleWeather.current);
function getWeatherEmoji(condition) {
  if (condition === "sunny") {
    return "☀️";
  } else if (condition === "cloudy") {
    return "☁️";
  } else if (condition === "rainy") {
    return "🌧️";
  }
  return "🌡️";
}
function updateBackground(condition) {
  const card = document.getElementById("current-weather-card");

  if (condition === "sunny") {
    card.style.backgroundColor = "#fff3cd";
  } else if (condition === "cloudy") {
    card.style.backgroundColor = "#e2e3e5";
  } else if (condition === "rainy") {
    card.style.backgroundColor = "#d1ecf1";
  }
}
function renderForecast(days) {
  const forecastContainer = document.querySelector(".forecast-container");

  forecastContainer.innerHTML = "";

  days.forEach(function (day) {
    const card = document.createElement("div");
    card.className = "forecast-card";

    card.innerHTML = `
      <h3>${day.day}</h3>
      <p>${getWeatherEmoji(day.condition)}</p>
      <p>${formatTemperature(day.maxTemp)} / ${formatTemperature(day.minTemp)}</p>
    `;

    forecastContainer.appendChild(card);
  });
}
renderForecast(sampleWeather.daily);
const unitButton = document.getElementById("unit-toggle");

unitButton.addEventListener("click", function () {
  isCelsius = !isCelsius;

  renderCurrent(currentWeatherData.current);
  renderForecast(currentWeatherData.daily);
  unitButton.textContent = isCelsius ? "Switch to °F" : "Switch to °C";
});
function formatTemperature(celsius) {
  if (isCelsius) {
    return celsius + "°C";
  } else {
    const fahrenheit = (celsius * 9) / 5 + 32;
    return fahrenheit.toFixed(1) + "°F";
  }
}
const form = document.querySelector("form");
const cityInput = document.getElementById("city-input");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const userInput = cityInput.value;
  if (userInput.trim() === "") {
    alert("Please enter a city name");
    return;
  }
  const cityKey = userInput.trim().toLowerCase();
  const weatherData = cityWeatherData[cityKey];
  if (!weatherData) {
    alert("Weather data not available for this city");
    return;
  }
  currentWeatherData = weatherData;
  renderCurrent(weatherData.current);
  renderForecast(weatherData.daily);
});
