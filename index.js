const tempEl = document.getElementById("temp");
const windEl = document.getElementById("wind");
const timeEl = document.getElementById("time");
const cityInput = document.getElementById("cityInput");
const form = document.getElementById("weatherForm");
const commonCitiesEl = document.getElementById("commonCities");


async function getCoordinates(city) {
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
  const data = await res.json();
  if (!data.results || data.results.length === 0) throw new Error("City not found");
  const { latitude, longitude, name, country } = data.results[0];
  return { latitude, longitude, name, country };
}

async function getWeather(lat, lon) {
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
  const data = await res.json();
  return data.current_weather;
}

function displayWeather(weather) {
  tempEl.textContent = `${weather.temperature} °C`;
  windEl.textContent = `${weather.windspeed} km/h`;
  timeEl.textContent = weather.time;
}

async function loadCommonCities() {
  const cities = ["Delhi", "London", "Tokyo", "New York", "Paris", "Sydney"];
  let html = "";

  for (const city of cities) {
    try {
      const { latitude, longitude } = await getCoordinates(city);
      const weather = await getWeather(latitude, longitude);
      html += `
        <tr>
          <td>${city}</td>
          <td>${weather.temperature}</td>
          <td>${weather.windspeed}</td>
          <td>${weather.time}</td>
        </tr>
      `;
    } catch (error) {
      html += `<tr><td>${city}</td><td colspan="3" class="text-danger">Error</td></tr>`;
    }
  }

  commonCitiesEl.innerHTML = html;
}


form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  tempEl.textContent = windEl.textContent = timeEl.textContent = "Loading...";
  try {
    const { latitude, longitude } = await getCoordinates(city);
    const weather = await getWeather(latitude, longitude);
    displayWeather(weather);
  } catch (err) {
    tempEl.textContent = windEl.textContent = timeEl.textContent = "Error";
  }
});


loadCommonCities();
