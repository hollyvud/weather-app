import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';
import './App.css'
import './styles/main.scss'

import { getWeather } from "./services/weatherApi";
import { getCity } from './services/geocodingApi';

import Search from './components/Search/Search'
import WeatherCard from './components/WeatherCard/WeatherCard';
import WeatherInfo from './components/Weather_info/Weather_info';
import Forecast from './components/Forecast/Forecast';
import Overview from './components/Overview/Overview';
import Precipitation from './components/Precipitation/Precipitation';
import Sunset from './components/Sunset/Sunset';

function App() {
  const [weather, setWeather] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  if (!weather) {
      return (
      <>
        <h2>Выберите город</h2>
        <Search
          setWeather={setWeather}
          setSelectedCity={setSelectedCity}
        />
      </>
      )
      
  }


  return (
    <main className='weather'>
      <section className="weather__header header">
        <div className="header__container container">
          <div className="header__search search">
            <Search
              setWeather={setWeather}
              setSelectedCity={setSelectedCity}
            />
          </div>
          <div className="header__main main">
            <WeatherCard
              weather={weather}
              city={selectedCity}
            />
          </div>
          <div className="header__info info">
            <WeatherInfo
              weather={weather}
            />
          </div>
        </div>
      </section>
      <section className="weather__body body">
        <div className="body__container container">
          <div className="body__forecast forecast">
            <Forecast
              weather={weather}
            />
          </div>
          <div className="body__overview overview">
            <Overview
              weather={weather}
            />
          </div>
          <div className="body__footer footer">
            <Precipitation
              weather={weather}
            />
            <Sunset
              weather={weather}
            />
          </div>
        </div>
      </section>
    </main>
  )
}

export default App




  {/*useEffect(() => {
    async function loadWeather(input) {
      try {
        const data = await getWeather(input);

        setWeather(data)
        console.log(data);
      } catch (error) {
        console.error(error);
      }
    }
    loadWeather();
  },[]);
  */}
