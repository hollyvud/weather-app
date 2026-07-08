import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';

import { getWeatherImage } from '../../utils/getWeatherImage'



function WeatherCard({city, weather}) {

    function getDayOfWeek(dateString) {
        return new Date(dateString).toLocaleDateString("en-EN", {
        weekday: "long",
        });
    }

    



    if (!city || !weather) {
    return <h2>Выберите город</h2>;
  }

  const image = getWeatherImage(
    weather.current.weather_code,
    weather.current.is_day,
    weather.current.wind_speed_10m
);



  return (
    <>
        <div className="main__image">
            <img src={image} alt="" className="main_image-content icon-big" />
        </div>
        <div className="main__temperature">
            <h1 className="main__temperature-content temperature-heading">{weather.current.apparent_temperature}{weather.current_units.apparent_temperature}</h1>
        </div>
        <div className="main__other">
            <h2 className="main__h2">
                <span className='main__city'>{city.name}</span>
                <span className='main__day-of-week'>{getDayOfWeek(weather.daily.time[0])}</span>
            </h2>
        </div>
    </>
  )
    
}

export default WeatherCard
