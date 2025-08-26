import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import { useState } from "react";
export default function WeatherApp(){
    let [weatherInfo,setWeatherInfo]=useState({
        city:"Delhi",
        feelsLike:24.84,
        temp:25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:47,
        weather:"haze",

    });

    let updateWeather = (newinfo)=>{
       setWeatherInfo(newinfo)
    }
    

    return (
        <div>
            <h2>WetherApp</h2>
            <SearchBox updateWeather={updateWeather} />
            <InfoBox info={weatherInfo}/>
            
        </div>
    );
}