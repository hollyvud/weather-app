import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';

import Barometer from '../../assets/images/barometer.png';
import Uv from '../../assets/images/uv.png';
import Air from '../../assets/images/air-pollution.png';    


function Overview({weather}) {

    if (!weather) {
        return <h2>Выберите город</h2>;
    }

    const airIndex="нет";
    const uvIndex=Math.ceil(weather.daily.uv_index_max[0]);
    const pressure=Math.ceil(weather.current.pressure_msl);

  return (
    <>
        <div className="overview__heading">
            <h2 className="overview__h2">Today’s Overview</h2>
        </div>
        <div className="overview__menu">
            <div className="overview__menu-item block">
                <div className="overview__title">
                    <p className="overview__text">Air Quality Index</p>
                </div>
                <div className="overview__body">
                    <div className="overview__content">
                        <h3 className="overview__h3">{airIndex}</h3>
                        <p className="overview__rating"></p>
                    </div>
                    <div className="overview__image">
                        <img src={Air} alt="" className="overview__icon" />
                    </div>
                </div>
            </div>
             <div className="overview__menu-item block">
                <div className="overview__title">
                    <p className="overview__text">UV Index</p>
                </div>
                <div className="overview__body">
                    <div className="overview__content">
                        <h3 className="overview__h3">{uvIndex}</h3>
                        {uvIndex >= 7 ? (
                            <p className="overview__rating" style={{ color: 'var(--color-moderate)' }}>Moderate</p>
                        ) : uvIndex >= 3 && uvIndex < 7 ? (
                            <p className="overview__rating" style={{ color: '#fff' }}>Normal</p>
                        ) : uvIndex < 3 ? (
                            <p className="overview__rating" style={{ color: 'var(--color-good)' }}>Good</p>
                        ) : (
                            <p className="overview__rating" style={{ color: '#fff' }}>другое</p>)}
                    </div>
                    <div className="overview__image">
                        <img src={Uv} alt="" className="overview__icon" />
                    </div>
                </div>
            </div>
             <div className="overview__menu-item block">
                <div className="overview__title">
                    <p className="overview__text">Pressure (hpa)</p>
                </div>
                <div className="overview__body">
                    <div className="overview__content">
                        <h3 className="overview__h3">{pressure}</h3>
                        {pressure >= 1018 ? (
                            <p className="overview__rating" style={{ color: 'var(--color-moderate)' }}>Moderate</p>
                        ) : pressure >= 1008 && pressure < 1018 ? (
                            <p className="overview__rating" style={{ color: 'var(--color-good)' }}>Good</p>
                        ) : pressure <= 1008 ? (
                            <p className="overview__rating" style={{ color: '#fff' }}>Normal</p>
                        ) : (
                            <p className="overview__rating" style={{ color: '#fff' }}>другое</p>)}
                    </div>
                    <div className="overview__image">
                        <img src={Barometer} alt="" className="overview__icon" />
                    </div>
                </div>
            </div>
        </div>
    </>
  )
    
}

export default Overview