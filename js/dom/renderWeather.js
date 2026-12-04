import { getWeather, geocoding } from "../api/weatherService.js";

function getAdvice(temperature, wind, rainProb, precipitation) {
    if (temperature <= 2) {
        return "Risque de gel : protéger les plantes fragiles.";
    } else if (temperature >= 35) {
        return "Forte chaleur : arroser tôt le matin ou le soir.";
    } else if (wind >= 40) {
        return "Vent fort : tuteurer les jeunes plants.";
    } else if (rainProb >= 60 || precipitation > 0) {
        return "Risque de pluie : réduire l'arrosage.";
    } else {
        return "Conditions normales : arrosage habituel.";
    }
}

async function loadWeather(city) {
    const tempEl = document.getElementById("weather-temp");
    const windEl = document.getElementById("weather-wind");
    const rainEl = document.getElementById("weather-rain");
    const adviceEl = document.getElementById("weather-advice");
    const statusEl = document.getElementById("weather-status");

    statusEl.classList.add("hidden");
    adviceEl.textContent = "Chargement...";

    try {
        const place = await geocoding(city);
        const weather = await getWeather(place.latitude, place.longitude);

        const temperature = weather.current.temperature_2m;
        const wind = weather.current.wind_speed_10m;
        const precipitation = weather.current.precipitation;
        const rainProb = weather.daily.precipitation_probability_max[0];

        tempEl.textContent = `${temperature} °C`;
        windEl.textContent = `${wind} km/h`;
        rainEl.textContent = `${precipitation} mm (${rainProb}%)`;
        adviceEl.textContent = getAdvice(temperature, wind, rainProb, precipitation);
    } catch (error) {
        console.error(error);
        if (error.message === "Ville introuvable" || error.message === "Service indisponible") {
            statusEl.textContent = error.message;
        } else {
            statusEl.textContent = "Erreur réseau";
        }
        statusEl.classList.remove("hidden");
        adviceEl.textContent = "Météo indisponible";
    }
}

export function setupWeather() {
    const weatherForm = document.getElementById("weather-form");
    const cityInput = document.getElementById("city-input");

    weatherForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const city = cityInput.value.trim();
        if (city !== "") {
            loadWeather(city);
        }
    });

    loadWeather(cityInput.value.trim() || "Safi");
}