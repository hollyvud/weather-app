import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';


function Sunset({weather}) {

    function formattedTime(time) {
        return new Date(time).toLocaleTimeString("ru-RU", {
            hour: "numeric",
            minute: "2-digit",
        })
    }

  return (
    <>
        <div className="footer__sunset sunset">
            <div className="sunset__content block">
                <p className="sunset__title">Sunrise & Sunset</p>
                <div className="sunset__menu">
                    <div className="sunset__item">
                        <svg className='sunset__icon' viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M34 36C34 33.3478 32.9464 30.8043 31.0711 28.9289C29.1957 27.0536 26.6522 26 24 26C21.3478 26 18.8043 27.0536 16.9289 28.9289C15.0536 30.8043 14 33.3478 14 36M24 4V18M32 12L24 4L16 12M8.44 20.44L11.28 23.28M2 36H6M42 36H46M36.72 23.28L39.56 20.44M46 44H2" stroke="#6A6969" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                        <div className="sunset__text">
                            <span className="sunset__subtitle">Sunrise</span>
                            <p className="sunset__time">{formattedTime(weather.daily.sunrise[0])}</p>
                        </div>
                    </div>
                    <div className="sunset__item">
                        <svg className='sunset__icon' viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M34 36C34 33.3478 32.9464 30.8043 31.0711 28.9289C29.1957 27.0536 26.6522 26 24 26C21.3478 26 18.8043 27.0536 16.9289 28.9289C15.0536 30.8043 14 33.3478 14 36M24 18V4M16 10L24 18L32 10M8.44 20.44L11.28 23.28M2 36H6M42 36H46M36.72 23.28L39.56 20.44M46 44H2" stroke="#6A6969" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                        <div className="sunset__text">
                            <span className="sunset__subtitle">Sunset</span>
                            <p className="sunset__time">{formattedTime(weather.daily.sunset[0])}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
    
}

export default Sunset