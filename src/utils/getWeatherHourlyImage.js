import Clear_Day from "../assets/images/Clear_Day.png";
import Clear_Night from "../assets/images/Clear_Night.png";
import Cloudy from "../assets/images/Cloudy.png";
import Heavy_Rain from "../assets/images/Heavy-Rain.png";
import Light_Rain_Day from "../assets/images/Light-Rain_Day.png";
import Light_Rain_Night from "../assets/images/Light-Rain_Night.png";
import Windy_Day from "../assets/images/Windy_Day.png";
import Windy_Night from "../assets/images/Windy_Night.png";
import Thunderstorm from "../assets/images/Thunderstorm.png";

const weatherImages = {
  cloudy: {
    codes: [1, 2, 3, 45, 48],
    img: Cloudy,
  },

  heavyRain: {
    codes: [65, 67],
    img: Heavy_Rain,
  },

  thunderstorm: {
    codes: [95, 96, 99],
    img: Thunderstorm,
  },
};

const lightRainCodes = [51, 53, 55, 56, 57, 61, 63, 66, 80, 81, 82];

export function getWeatherHourlyImage(weatherCode, isDay, windSpeed) {
  
  // Небольшой дождь
  if (lightRainCodes.includes(weatherCode)) {
    return isDay ? Light_Rain_Day : Light_Rain_Night;
  }

    // Сильный ветер
  if (windSpeed >= 15) {
    return isDay ? Windy_Day : Windy_Night;
  }

  // Ясно
  if (weatherCode === 0) {
    return isDay ? Clear_Day : Clear_Night;
  }

  // Остальные состояния
  for (const item of Object.values(weatherImages)) {
    if (item.codes.includes(weatherCode)) {
      return item.img;
    }
  }

  return Cloudy;
}