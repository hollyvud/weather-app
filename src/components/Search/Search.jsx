import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';

import { getWeather } from "../../services/weatherApi";
import { getCity } from '../../services/geocodingApi';

function Search({ setWeather, setSelectedCity }) {

const [city, setCity] = useState([]);
const [inputText, setInputText] = useState('');
const [debouncedQuery, setDebouncedQuery] = useState("");


useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(inputText);
    }, 600);

    return () => clearTimeout(timerId);
  }, [inputText]);

useEffect(() => {
    if (debouncedQuery.trim().length < 2) {
      setCity([]);
      return;
    }
    loadCity();
}, [debouncedQuery]);


async function loadCity() {
    try {
      const city = await getCity(debouncedQuery.toLowerCase());
      setCity(city.results ?? []);
      console.log(city.results);
    } catch (error) {
      console.error(error);
    }
};

async function handleClickWeather (item, lat, long, event) {
    event.preventDefault();

    try {
        const data = await getWeather(lat, long);
        setWeather(data);
        console.log(data);

        setSelectedCity(item);
        setInputText('');
        filterCity(item);

    } catch (error) {
      console.error(error);
    }
    
    console.log('Ссылка нажата, функция выполнена!');

  };

const filterCity = (item) =>{
    setCity((prevCity) => prevCity.filter((i) => i.id === item.id));
  };


  return (
    <>
        <input className='search__input' placeholder='Search city...' type="text" value={inputText} onChange={(e) => setInputText(e.target.value)}/>
        <div className={city.length === 0 ? "search__dropdown dropdown visually-hidden" : "search__dropdown dropdown"}>
            <ul className="dropdown__menu">
                {city.map((item) => (
                    <li key={`${item.latitude}-${item.longitude}`} className='dropdown__menu-item'>
                        <a className='dropdown__menu-link' href="#" onClick={(e) => handleClickWeather(item, item.latitude, item.longitude, e)}>{item.name}, {item.admin1}, {item.country}</a>
                    </li>
                ))}
            </ul>
        </div>
    </>
  )
    
}

export default Search
