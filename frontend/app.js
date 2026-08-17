window.getWeather = async function() {
  const city = document.getElementById("cityInput").value;
  const weatherCard = document.getElementById("weatherCard");

  if (!city) {
    weatherCard.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  // Show loader
  weatherCard.innerHTML = '<div class="loader"></div>';

  try {
    const response = await fetch(`/weather?city=${city}`);
    const data = await response.json();

    if (data.error) {
      weatherCard.innerHTML = `<p>${data.error}</p>`;
      return;
    }

    weatherCard.innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>🌥 Weather: ${data.weather[0].description}</p>
      <p>💨 Wind: ${data.wind.speed} m/s</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (err) {
    weatherCard.innerHTML = "<p class='error'>⚠️ Error fetching weather data.</p>";
  }
};
