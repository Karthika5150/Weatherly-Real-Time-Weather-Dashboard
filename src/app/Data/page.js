"use client";
import React, { useEffect, useState } from "react";

const Data = () => {
  const [city, setCity] = useState("thousand lights");
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);
  // const [forecast, setForecast] = useState(null);



  // console.log(weather);

  return (
    <>
      <div className="box-container">
        <div>
          <input
            onChange={(e) => setCity(e.target.value)}
            value={city}
            className="input"
            placeholder="search city"
          />
        </div>
        <button onClick={setWeather}>getWeather</button>

        {error && error.message}
        <p>{}</p>
        {weather && (
          <div>
            forecast
            <h1>Today weather in {weather.location.name}</h1>
            <p>{weather.current.temp_c}&deg;</p>
          </div>
        )}

        {/* {weather.forecast.forecast.map((item, index) => (
          <div key={index}>
            <h1>{item.forcastday}</h1>
            <h1>{item.name}</h1>
          </div>
        ))} */}
      </div>
    </>
  );
};

export default Data;
