import Clear_Day from "../assets/icons/Clear_Day.svg";
import Clear_Night from "../assets/icons/Clear_Night.svg";
import Cloudy from "../assets/icons/Cloudy.svg";
import Heavy_Rain from "../assets/icons/Heavy-Rain.svg";
import Light_Rain_Day from "../assets/icons/Light-Rain_Day.svg";
import Light_Rain_Night from "../assets/icons/Light-Rain_Night.svg";
import Windy from "../assets/icons/Windy.svg";
import Thunderstorm from "../assets/icons/Thunderstorm.svg";

const weatherIcons = {
  cloudy: {
    codes: [1, 2, 3, 45, 48],
    icon: Cloudy,
  },

  heavyRain: {
    codes: [65, 67],
    icon: Heavy_Rain,
  },

  thunderstorm: {
    codes: [95, 96, 99],
    icon: Thunderstorm,
  },
};

const lightRainCodes = [51, 53, 55, 56, 57, 61, 63, 66, 80, 81, 82];

export function getWeatherIcon(weatherCode, isDay, windSpeed = 0) {
  
  // Небольшой дождь
  if (lightRainCodes.includes(weatherCode)) {
    return isDay ? Light_Rain_Day : Light_Rain_Night;
  }

    // Сильный ветер
  if (windSpeed >= 15) {
    return Windy;
  }

  // Ясно
  if (weatherCode === 0) {
    return isDay ? Clear_Day : Clear_Night;
  }

  // Остальные состояния
  for (const item of Object.values(weatherIcons)) {
    if (item.codes.includes(weatherCode)) {
      return item.icon;
    }
  }

  return Cloudy;
}