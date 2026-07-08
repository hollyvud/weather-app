import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';

import { getWeatherDailyImage } from '../../utils/getWeatherDailyImage'
import { getWeatherHourlyImage } from '../../utils/getWeatherHourlyImage'



function Forecast({weather}) {

  const [todayActive, setTodayActive] = useState(false);


  if (!weather) {
    return <h2>Выберите город</h2>;
  }

  function getDayOfWeek(dateString) {
    return new Date(dateString).toLocaleDateString("en-EN", {
     weekday: "short",
      });
  }

  function formattedTime(time) {
    return new Date(time).toLocaleTimeString("ru-RU", {
      hour: "numeric",
      minute: "2-digit",
    })
  }

  const hourlyCard = weather.hourly.time.slice(0,24).map((time, index) =>({
    time: formattedTime(time),
    weatherCode: weather.hourly.weather_code[index],
    temperature: weather.hourly.temperature_2m[index],
    image: getWeatherHourlyImage(
      weather.hourly.weather_code[index],
      weather.hourly.is_day[index],
      weather.hourly.wind_speed_10m[index]
    )
  }))
  console.log(hourlyCard);

    const dailyCard = weather.daily.time.map((time, index) =>({
    date: getDayOfWeek(time),
    weatherCode: weather.daily.weather_code[index],
    temperature: weather.daily.temperature_2m_max[index],
    image: getWeatherDailyImage(
      weather.daily.weather_code[index],
      weather.daily.wind_speed_10m_max[index]
    )
  }))
  console.log(dailyCard);


    

  const imageCurrent = getWeatherHourlyImage(
    weather.hourly.weather_code,
    weather.current.is_day,
    weather.current.wind_speed_10m
);

  const imageDaily = getWeatherDailyImage(
    weather.daily.weather_code,
    weather.daily.wind_speed_10m_max
);

 function handleClickWeather(e){
    e.preventDefault();
    setTodayActive((prev) => !prev);
    
 }



  return (
    <>
      <div className="forecast__tabs">
        <a href="#" className={`forecast__button ${todayActive ? 'is-active' : ''}`} onClick={handleClickWeather}>Today</a>
        <a href="#" className={`forecast__button ${!todayActive ? 'is-active' : ''}`} onClick={handleClickWeather}>Week</a>
      </div>
      <div className="forecast__menu">
        {todayActive ? hourlyCard.map((hour) => (
          <div className="forecast__menu-item block-small">
            <h4 className="forecast__h4">{hour.time}</h4>
            <img src={hour.image} alt="" className="forecast__img" />
            <h3 className="forecast__h3">{Math.ceil(hour.temperature)}°</h3>
          </div>
        )) : dailyCard.map((day) => (
          <div className="forecast__menu-item block-small">
            <h3 className="forecast__h3">{day.date}</h3>
            <img src={day.image} alt="" className="forecast__img" />
            <h3 className="forecast__h3">{Math.ceil(day.temperature)}°</h3>
          </div>
        ))}
      </div>
    </>
  )
    
}

export default Forecast