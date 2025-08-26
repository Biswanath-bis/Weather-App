import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';

export default function SearchBox({ updateWeather }) {
    let [city, setCity] = useState("");
    let API_URL = "https:api.openweathermap.org/data/2.5/weather";
    let API_KEY = "cfbf3c64bda1f327e16f8dee48a64144";
   
        let getWeatherInfo = async () => {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
            let jsonResponse = await response.json();
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            };
            console.log(result);
            return result;
        };

   
    let handelInputChange = (event) => {
        setCity(event.target.value);
    }
   
        let handelSubmit = async (event) => {
            event.preventDefault();
            setCity("");
            let newinfo = await getWeatherInfo();
            updateWeather(newinfo);
        }
    return (
        <div>

            <form onSubmit={handelSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handelInputChange} />
                <br></br>
                <br></br>
                <Button variant="contained" type="submit">Search</Button>

            </form>

        </div>
    );
}