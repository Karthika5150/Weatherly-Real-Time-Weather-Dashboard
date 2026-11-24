// "use client";
import React from "react";
import Main from "./Home/page";
import Sidebar from "./Components/page";

export default async function Home() {
  // const [city, setCity] = useState("");
  // const [weather, setWeather] = useState(null);

  // const handleweather=()=>{

  // const ApiKey = "92bebb9c422e223e4ca55469dcc9182f";

  // const url = `https://api.weatherstack.com/current?access_key=${ApiKey}&query=${city},india`;

  // fetch(url)
  //        then.response=(response)=>response.json();
  //        then.response=()=>response.weather;
  //        if(weather.success===false){
  //           alert('error');
  //        }
  //        else{
  //         setWeather(city);
  //        }
  // }

  // const handleChange=(e)=>{
  //     setPlace(e.target.place)
  // }

  // const url =
  //   "https://api.weatherstack.com/current?access_key=92bebb9c422e223e4ca55469dcc9182f&query=${ci}";

  // const options = {
  //   method: "Get",
  // };

  // try {
  //   const response = await fetch(url, options);
  //   const result = await response.text();
  //   console.log(result);
  // } catch (error) {
  //   console.log("error");
  // }

  return (
    <>
      <div className="home-container">
        <div className="side-container">
          <Sidebar />
        </div>
        <div className="main-container">
          <Main />
        </div>
      </div>
    </>
  );
}
