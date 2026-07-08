export async function getWeather(lat,long) {


    
    const url =
  `https://api.open-meteo.com/v1/forecast` +
  `?latitude=${lat}` +
  `&longitude=${long}` +

  // Текущая погода
  `&current=` +
  [
    "temperature_2m",
    "apparent_temperature",
    "weather_code",
    "wind_speed_10m",
    "pressure_msl",
    "cloud_cover",
    "precipitation",
    "relative_humidity_2m",
    "is_day"
  ].join(",") +

  // Почасовой прогноз
  `&hourly=` +
  [
    "temperature_2m",
    "weather_code",
    "precipitation",
    "precipitation_probability",
    "wind_speed_10m",
    "pressure_msl",
    "cloud_cover",
    "uv_index",
    "is_day"
  ].join(",") +

  // Прогноз на неделю
  `&daily=` +
  [
    "weather_code",
    "temperature_2m_max",
    "temperature_2m_min",
    "precipitation_sum",
    "precipitation_probability_max",
    "wind_speed_10m_max",
    "uv_index_max",
    "sunrise",
    "sunset"
  ].join(",") +

  `&forecast_days=7` +
  `&timezone=auto`;

    const response = await fetch(url);

    if(!response.ok){
        throw new Error('Ошибка битч');
    }

    return response.json();

}

`https://api.open-meteo.com/v1/forecast?latitude=57.15222&longitude=65.52722`