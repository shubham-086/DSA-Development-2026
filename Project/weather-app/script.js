const API_URL = "https://weatherapi-com.p.rapidapi.com/forecast.json";
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "9198aaca27msh3ed14986f5ed910p1b3b8djsncff0341ebe94",
    "x-rapidapi-host": "weatherapi-com.p.rapidapi.com",
  },
};

const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-btn");
const weatherContainer = document.getElementById("weather-container");

const cityNameElement = document.querySelector(".city-name");
const regionCountryElement = document.querySelector(".region-country");
const localTimeElement = document.querySelector("#local-time");
const temperatureElement = document.querySelector("#temperature");
const weatherConditionElement = document.querySelector("#condition-text");
const weatherIconElement = document.getElementById("weather-icon");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windSpeedElement = document.getElementById("wind-speed");
const uvIndexElement = document.getElementById("uv-index");
const aqiElement = document.getElementById("air-quality");
const forecastListElement = document.getElementById("forecast-list");

function getUVLabel(uv) {
  if (uv < 3) {
    return `${uv} Low`;
  } else if (uv < 6) {
    return `${uv} Moderate`;
  } else if (uv < 8) {
    return `${uv} High`;
  } else if (uv < 11) {
    return `${uv} Very High`;
  } else {
    return `${uv} Extreme`;
  }
}

function getAQILabel(index) {
  const labels = {
    1: `${index} Good`,
    2: `${index} Fair`,
    3: `${index} Poor`,
    4: `${index} Very Poor`,
    5: `${index} Extremely Poor`,
  };
  return labels[index] || `${index} Unknown`;
}

// format the date to a more readable format
function formatLocalTime(localtime) {
  const date = new Date(localtime.replace(" ", "T"));
  const datePart = date.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const timePart = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart} at ${timePart}`;
}

function getDayName(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

async function getWeather(city) {
  try {
    const url = `${API_URL}?q=${encodeURIComponent(city)}&days=3&aqi=yes&alerts=no`;
    const response = await fetch(url, options);
    const result = await response.json();
    updateWeatherUI(result);
  } catch (error) {
    console.error(error);
  }
}

function updateWeatherUI(data) {
  const { location, current, forecast } = data;

  // console.log(data); // Log the entire data object for debugging

  // Location Info
  cityNameElement.textContent = location.name;
  regionCountryElement.textContent = `${location.region}, ${location.country}`;
  localTimeElement.textContent = formatLocalTime(location.localtime);

  // Current Weather Info
  temperatureElement.textContent = `${current.temp_c}`;
  weatherConditionElement.textContent = current.condition.text;
  weatherIconElement.src = current.condition.icon;
  feelsLikeElement.textContent = `${current.feelslike_c}`;
  humidityElement.textContent = `${current.humidity}%`;
  windSpeedElement.textContent = `${current.wind_kph} kph`;
  uvIndexElement.textContent = getUVLabel(current.uv);
  aqiElement.textContent = getAQILabel(current.air_quality["us-epa-index"]);

  // Forecast Info
  forecastListElement.innerHTML = forecast.forecastday
    .map(
      (day) => `
    <div class="forecast-item">
      <span class="day">${getDayName(day.date)}</span>
      <img class="forecast-icon" src="${day.day.condition.icon}" alt="Forecast Icon" />
      <span class="desc">${day.day.condition.text}</span>
      <span class="temps"><strong>${day.day.maxtemp_c}°</strong> / ${day.day.mintemp_c}°</span>
    </div>
  `,
    )
    .join("");
}

//Event listener for search button
searchButton.addEventListener("click", () => {
  getWeather(cityInput.value);
});

//Event listener for Enter key press in the input field
cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    getWeather(cityInput.value);
  }
});

// Load default city weather on page load
document.addEventListener("DOMContentLoaded", () => {
  getWeather("Lucknow");
});
