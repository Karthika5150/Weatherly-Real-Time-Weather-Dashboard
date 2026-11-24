"use client";
import React, { useState, useEffect } from "react";
import { MdLocationOn } from "react-icons/md";

const Main = () => {
  const [city, setCity] = useState("Thousand lights");
  const [error, setError] = useState("");
  const [weather, setWeather] = useState(null);
  const [days, setDays] = useState("");
  const [dates, setDates] = useState("");
  const [times, setTimes] = useState("");
  const [states, setStates] = useState([]);

  const fetchWeatherData = async (searchCity) => {
    const q = searchCity?.trim();
    if (!q) return;

    setError("");
    try {
      const url = `https://api.weatherapi.com/v1/forecast.json?key=7263337b5ed54a638f8120107250205&q=${encodeURIComponent(
        q
      )}&days=7&aqi=no`;
      const res = await fetch(url);
      const datas = await res.json();

      if (datas.error) {
        setError(datas.error.message || "Failed to find location");
      } else {
        setWeather(datas);

        if (datas.location?.localtime) {
          const [dPart, tPart] = datas.location.localtime.split(" ");
          setDates(dPart);
          setTimes(tPart);

          const d = new Date(datas.location.localtime.replace(" ", "T"));
          const weekday = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ];
          setDays(weekday[d.getDay()]);
        }
      }
    } catch (err) {
      console.error(err);
      setError("Error fetching weather data. Please try again.");
    }
  };

  useEffect(() => {
    fetchWeatherData("Thousand lights");
  }, []);

  const handleSearch = () => {
    if (city.trim()) {
      fetchWeatherData(city.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Other cities weather
  useEffect(() => {
    const getCitiesWeather = async () => {
      const cities = ["Kerala", "Mumbai", "Delhi", "Karnataka"];
      try {
        const results = await Promise.all(
          cities.map(async (item) => {
            const url = `https://api.weatherapi.com/v1/forecast.json?key=7263337b5ed54a638f8120107250205&q=${encodeURIComponent(
              item
            )}&days=1&aqi=no`;
            const res = await fetch(url);
            return res.json();
          })
        );
        const valid = results.filter((item) => !item.error);
        setStates(valid);
      } catch (err) {
        console.error("Error fetching other cities:", err);
      }
    };

    getCitiesWeather();
  }, []);

  // Prepare Today's Highlights
  const highlights = [
    {
      id: 0,
      name: "Chance of Rain",
      value: `${weather?.forecast?.forecastday?.[0]?.day?.daily_chance_of_rain ?? 0}%`,
      img: "/assets/chart.png",
    },
    {
      id: 1,
      name: "UV index",
      value: `${weather?.current?.uv ?? 0}`,
      img: "/assets/uvsun.png",
    },
    {
      id: 2,
      name: "Wind Status",
      value: `${weather?.current?.wind_kph ?? 0} km/h`,
      img: "/assets/chart.png",
    },
    {
      id: 3,
      name: "Humidity",
      value: `${weather?.current?.humidity ?? 0}%`,
      img: "/assets/cloud.png",
    },
  ];

  // Prepare 7-day forecast cards
  const weekdayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const apiForecastDays = weather?.forecast?.forecastday || [];
  const displayForecast = [];

  for (let i = 0; i < 7; i++) {
    if (apiForecastDays[i]) {
      const d = new Date(apiForecastDays[i].date + "T00:00:00");
      displayForecast.push({
        day: weekdayNames[d.getDay()],
        temp: `${Math.round(apiForecastDays[i].day?.maxtemp_c ?? 0)}°`,
        icon: apiForecastDays[i].day?.condition?.icon
          ? `https:${apiForecastDays[i].day.condition.icon}`
          : "/assets/Sun.png",
      });
    } else if (apiForecastDays.length > 0) {
      const baseDate = new Date(apiForecastDays[0].date + "T00:00:00");
      baseDate.setDate(baseDate.getDate() + i);
      const estTemp = Math.round(apiForecastDays[0].day?.maxtemp_c ?? 25);
      displayForecast.push({
        day: weekdayNames[baseDate.getDay()],
        temp: `${estTemp}°`,
        icon: "/assets/Sun.png",
      });
    }
  }

  return (
    <>
      <div>
        {/* header */}
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2">
            <div className="input-icon">
              <span className="search">
                <button type="button" onClick={handleSearch}>
                  <img
                    src="/assets/search.png"
                    alt="search"
                    className="img-fluid"
                  />
                </button>
              </span>
              <input
                placeholder="Search City"
                className="input"
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={handleKeyDown}
                value={city}
              />
            </div>
            {error && <span className="text-danger small">{error}</span>}
          </div>
          <div className="user-div">
            <div className="d-flex gap-3">
              <div className="user-img">
                <img src="/assets/user.png" alt="user" className="img-fluid" />
              </div>
              <p className="user-txt">UserName</p>
            </div>
            <div className="arrow-div">
              <img src="/assets/arrow.png" alt="arrow" className="img-fluid" />
            </div>
          </div>
        </div>

        {/* section1 */}
        <div className="city-high-contain">
          <div className="city-weather-div">
            <div className="city-div1">
              <div>
                <div className="loc-div">
                  <div>
                    <MdLocationOn />
                  </div>
                  <div>
                    {weather?.location?.name
                      ? `${weather.location.name}, ${weather.location.country}`
                      : "Loading..."}
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2">
                <div>
                  <h2>{days || "Weather"}</h2>
                  <p className="mb-0">{dates}</p>
                  <p>{times}</p>
                </div>

                <div className="cloud-div">
                  <div className="cloud-img">
                    <img src="/assets/cloudicon.png" alt="cloud icon" />
                  </div>
                </div>
              </div>
              <div>
                <h2>
                  {weather?.current?.temp_c != null
                    ? `${Math.round(weather.current.temp_c)}`
                    : "0"}
                  &deg;C
                </h2>
                <p className="mb-0">
                  Wind speed : {weather?.current?.wind_kph ?? "0"} km/h
                </p>
              </div>
            </div>
            <div className="cen-cloud">
              <div className="cencloud-img">
                <img
                  src="/assets/cloudicon.png"
                  alt="cloud"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="city-div2">
              <div className="d-flex justify-content-end">
                <label className="toggle-label">
                  <input type="checkbox" className="check" />
                  <span className="slider"></span>
                </label>
              </div>
              <div className="cloudy-imgdiv">
                <img
                  src="/assets/cloudyimg.png"
                  className="img-fluid"
                  alt="cloudy"
                />
              </div>
              <div>
                <h6>{weather?.current?.condition?.text ?? ""}</h6>
                <p>
                  Feels Like{" "}
                  {weather?.current?.feelslike_c != null
                    ? `${Math.round(weather.current.feelslike_c)}°C`
                    : "0°C"}
                </p>
              </div>
            </div>
          </div>
          <div className="high-contain">
            <p>Today Highlight</p>

            <div className="box1-container">
              {highlights.map((box1) => (
                <div key={box1.id} className="box-content">
                  <p>{box1.name}</p>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <h4 className="mb-0 text-white">{box1.value}</h4>
                    <div className="small-box1">
                      <img
                        src={box1.img}
                        alt="weather-img"
                        className="img-fluid"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* section2 */}
        <div className="weekly-contain mt-3">
          <div className="weather-report">
            <div>
              <p>Today / Week</p>
              <div>
                <div className="weatherday-container">
                  {displayForecast.length > 0 ? (
                    displayForecast.map((item, idx) => (
                      <div className="day-box" key={idx}>
                        <p>{item.day}</p>
                        <img
                          src={item.icon}
                          alt="icon"
                          className="img-fluid"
                          style={{ maxHeight: "24px" }}
                        />
                        <p>{item.temp}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-secondary small">Loading forecast...</p>
                  )}
                </div>
                <div className="tomorrow-wea">    
                  <div className="d-flex gap-2">
                    <div>
                      <p className="thunder-txt">Tomorrow</p>
                      <p className="thunder-txt1">Humidity</p>
                    </div>
                    <div className="thunder-txt-h">
                      {weather?.forecast?.forecastday?.[1]?.hour?.[0]?.humidity ??
                        weather?.current?.humidity ??
                        0}
                      %
                    </div>
                  </div>
                  <div className="thunder-img">
                    <img
                      src="/assets/thunderstorms.png"
                      alt="thunder"
                      className="img-fluid"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="sunrise-div">
              <p>Sunrise</p>
              <h2>
                {weather?.forecast?.forecastday?.[0]?.astro?.sunrise ?? "0:00"}
              </h2>

              <p>Sunset</p>
              <h2>
                {weather?.forecast?.forecastday?.[0]?.astro?.sunset ?? "0:00"}
              </h2>

              <p>Moonrise</p>
              <h6>
                {weather?.forecast?.forecastday?.[0]?.astro?.moonrise ?? "0:00"}
              </h6>
            </div>
          </div>
          <div className="other-cites">
            <div className="d-flex justify-content-between">
              <p>Other Cities</p>
              <div>
                <button className="btn-1">Show all</button>
              </div>
            </div>
            <div className="city-tem-contain">
              {states.length > 0 ? (
                states.map((items, index) => (
                  <div className="city-tem" key={index}>
                    <div className="city-left">
                      <h2>
                        {items?.current?.temp_c != null
                          ? `${Math.round(items.current.temp_c)}°`
                          : "0°"}
                      </h2>
                      <div>
                        <p>
                          H
                          {Math.round(
                            items?.forecast?.forecastday?.[0]?.day?.maxtemp_c ??
                              items?.current?.temp_c ??
                              0
                          )}
                          ° L
                          {Math.round(
                            items?.forecast?.forecastday?.[0]?.day?.mintemp_c ??
                              (items?.current?.temp_c
                                ? items.current.temp_c - 5
                                : 0)
                          )}
                          °
                        </p>
                      </div>
                      <p>
                        {items?.location?.region ||
                          items?.location?.name ||
                          "City"}
                      </p>
                    </div>
                    <div className="sun-img">
                      <img
                        src="/assets/Sun.png"
                        alt="img"
                        className="img-fluid"
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-secondary small mt-3">Loading cities...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
