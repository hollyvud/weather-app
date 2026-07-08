import { useState } from 'react'
import { useEffect } from "react";
import { useRef } from 'react';
import {
  AreaChart,
  CartesianGrid,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


function Precipitation({weather}) {

    if (!weather) {
        return <h2>Выберите город</h2>;
    }

    const data = weather.hourly.time.slice(0, 24).map((time, index) => ({
        time: formattedTime(time),
        probability: weather.hourly.precipitation_probability[index],
    }));

    console.log(data);

    function formattedTime(time) {
        return new Date(time).toLocaleTimeString("ru-RU", {
            hour: "numeric",
            minute: "2-digit",
        })
    }

  return (
    <>
        <div className="footer__precipitation precipitation">
            <div className="precipitation__content block">
                <p className="precipitation__title">Precipitation</p>
                <div className="precipitation__body">
                    <ResponsiveContainer width="100%" height={131}>
                        <AreaChart data={data}
                            margin={{
                                left:-30
                            }}
                        >
                        <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3" style={{ stroke: '#6A6969' }}/>
                            <defs>
                                <linearGradient id="colorRain" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="30%" stopColor="#6a6969" stopOpacity={0.5}/>
                                    <stop offset="70%" stopColor="#6a6969" stopOpacity={0.1}/>
                                </linearGradient>
                            </defs>

                            <XAxis dataKey="time"
                                 tick ={{ fontSize:7, fontWeight:600,}} 
                                 style={{ fill: '#6A6969' }}
                                 tickLine={false}
                                 axisLine={false}
                                 interval={3}
                            />
                            <YAxis domain={[0, 100]} 
                                tick ={{ fontSize:7, fontWeight:600,}}
                                style={{ fill: '#6A6969' }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => `${value}%`}
                            />
                            <Tooltip formatter={(value) => [`${value}%`, "Precipitation"]} 
                                cursor={{ stroke: "red", strokeWidth: 0 }}
                            />

                            <Area
                                type="monotone"
                                dataKey="probability"
                                stroke= "#6A6969"
                                style={{ color: '#6A6969' }}
                                strokeWidth={4}
                                strokeLinecap="round"
                                fill="url(#colorRain)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </>
  )
    
}

export default Precipitation