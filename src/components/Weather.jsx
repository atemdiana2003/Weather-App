import React, { use, useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import sun_icon from '../assets/sun.png'
import cloud_icon from '../assets/cloud.png'
import drizzle_icon from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'
import humidity_icon from '../assets/humidity.png'

const Weather = () => {
    const inputRef = useRef()
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] =useState(true);
    const [error, setError] = useState("");
     "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m" 
    const allIcons = {
        "01d": sun_icon,
        "01n": sun_icon,
        "02d": cloud_icon,
        "02n": cloud_icon,
        "03d": cloud_icon,
        "03n": cloud_icon,
        "04d": rain_icon,
        "04n": rain_icon,
        "09d": rain_icon,
        "09n": rain_icon,
        "13d": snow_icon,
        "13n": snow_icon,
    }

    const latitude = 3.8667;
    const longitude = 11.5167;

    const getWeather = async (lat, lon)=>{
       if(city ===""){
            alert("Enter City Name");
            return;
        
        }
        try{
            const response = await fetch ("https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m"  
           );
            const data = await response.json();

            if(!response.ok){
                alert("No weather data found");
                return;
            }

            console.log(data);
            const icon = allIcons[data.weather[0].icon] || sun_icon;
            setWeatherData({
                humidity: data.current-weather.humidity,
                windSpeed: data.current-weather.windspeed,
                temparature: data.current-weather.temparature,
                location: {lat, lon},
                icon: icon
            })

        } catch (error){
            setWeatherData(false);
            console.error("Error in fetching weather data")
        }
    }
    useEffect(() =>{
        getWeather(latitude, longitude);
    },[]);
  return (
    <div className='weather'>
        <div className='search-bar'>
            <input ref={inputRef} type="text" placeholder='Search' />
            <img src={search_icon}  alt="" onClick={()=>search(inputRef.current.value)}/>
        </div>
        {weatherData?<>
        
         <img src={weatherData.icon} alt="" className='weather-icon'/>
        <p className='temperature'>{weatherData.temparature}oc</p>
        <p className='location'>{weatherData.location}</p>
        <div className="weather-data">
            <div className="col">
                <img src={humidity_icon} alt="" height={40} width={40} />
                <div>
                    <p>{weatherData.humidity}</p>
                    <span>Humidity</span>
                </div>
            </div>

             <div className="col">
                <img src={wind_icon} alt="" height={40} width={40} />
                <div>
                    <p>{weatherData.windSpeed} km/h</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
        </>:<></>}
       
    </div>
  )
}

export default Weather
