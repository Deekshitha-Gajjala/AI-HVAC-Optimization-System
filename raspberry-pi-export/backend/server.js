require("dotenv").config();
const express = require("express");
const cors = require("cors");
const calculateRecommendedTemp = require("./dmModel");

const app = express();

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY || "dca272f481be31230373b82a8d910a2c";
const WEATHER_LOCATION = process.env.WEATHER_LOCATION || "Hyderabad, Telangana";
const WEATHER_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const weatherCache = new Map();

const parseNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

async function fetchWeatherData(location) {
  const normalizedLocation = location?.trim() || WEATHER_LOCATION;
  const cacheKey = normalizedLocation.toLowerCase();
  const cached = weatherCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < WEATHER_CACHE_TTL_MS) {
    return cached.data;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    normalizedLocation
  )}&units=metric&appid=${OPENWEATHER_API_KEY}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`OpenWeather API error: ${response.status}`);
    }
    const json = await response.json();
    const data = {
      temp: json.main?.temp ?? 35,
      humidity: json.main?.humidity ?? 70,
      description: json.weather?.[0]?.description ?? "Current",
    };
    weatherCache.set(cacheKey, { timestamp: Date.now(), data });
    return data;
  } catch (error) {
    console.error("Weather fetch failed:", error.message);
    return {
      temp: 35,
      humidity: 70,
      description: "Unknown",
    };
  }
}

app.use(cors());

app.get("/api/dashboard", async (req, res) => {
  const parseNumber = (value, fallback) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const location = req.query.location || WEATHER_LOCATION;
  const weather = await fetchWeatherData(location);
  const roomArea = 100;
  const peopleCount = parseNumber(req.query.peopleCount, 0);
  const indoorTemp = parseNumber(req.query.indoorTemp, 24);
  const indoorHumidity = parseNumber(req.query.indoorHumidity, 55);
  const outdoorTemp = weather.temp;
  const outdoorHumidity = weather.humidity;
  const weatherDescription = weather.description;
  const weatherLocation = location;

  const { recommendedTemp, acStatus } = calculateRecommendedTemp({
    roomArea,
    peopleCount,
    indoorTemp,
    indoorHumidity,
    outdoorTemp,
    outdoorHumidity,
  });

  const occupancyRate = ((peopleCount / roomArea) * 100).toFixed(1);
  const energySaving = acStatus === "OFF"
    ? 100
    : Math.max(0, Math.round((24 - recommendedTemp) * 5));

  const reason = [];

  if (peopleCount === 0) {
    reason.push("No people detected, AC turned off to save energy");
  }

  if (peopleCount > 20) {
    reason.push("High Occupancy");
  }

  if (outdoorTemp > 30) {
    reason.push("High Outdoor Temperature");
  }

  if (indoorHumidity > 60) {
    reason.push("High Indoor Humidity");
  }

  res.json({
    roomArea,
    peopleCount,
    indoorTemp,
    indoorHumidity,
    outdoorTemp,
    outdoorHumidity,
    weatherDescription,
    weatherLocation,
    acStatus,
    recommendedTemp,
    occupancyRate,
    energySaving,
    reason,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});