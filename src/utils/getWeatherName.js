
const weatherNames = {
  cloudy: {
    codes: [1, 2, 3, 45, 48],
    name: "Cloudy",
  },

  heavyRain: {
    codes: [65, 67],
    name: "Heavy Rain",
  },

  thunderstorm: {
    codes: [95, 96, 99],
    name: "Thunderstorm",
  },
};

const lightRainCodes = [51, 53, 55, 56, 57, 61, 63, 66, 80, 81, 82];

export function getWeatherName(weatherCode, isDay, windSpeed = 0) {
  
  // Небольшой дождь
  if (lightRainCodes.includes(weatherCode)) {
    return "Light Rain";
  }

    // Сильный ветер
  if (windSpeed >= 15) {
    return "Windy";
  }

  // Ясно
  if (weatherCode === 0) {
    return "Clear";
  }

  // Остальные состояния
  for (const item of Object.values(weatherNames)) {
    if (item.codes.includes(weatherCode)) {
      return item.name;
    }
  }

  return "Cloudy";
}