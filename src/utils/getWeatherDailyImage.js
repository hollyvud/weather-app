import Clear_Day from "../assets/images/Clear_Day.png";
import Cloudy from "../assets/images/Cloudy.png";
import Heavy_Rain from "../assets/images/Heavy-Rain.png";
import Light_Rain_Day from "../assets/images/Light-Rain_Day.png";
import Windy_Day from "../assets/images/Windy_Day.png";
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
  lightRainCodes: {
    codes: [51, 53, 55, 56, 57, 61, 63, 66, 80, 81, 82],
    img: Light_Rain_Day,
  },
  clearDay: {
    codes: [0],
    img: Clear_Day,
  },
};

export function getWeatherDailyImage(weatherCode, windSpeed = 0) {

  if ( windSpeed >= 15){
    return Windy_Day;
  }

  for (const item of Object.values(weatherImages)){
    if (item.codes.includes(weatherCode)){
      return item.img;
    }
  }
  return Cloudy;
}