import React, { useEffect, useRef, useState } from 'react'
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
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [city, setCity] = useState("");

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

    // Default coordinates (you can change these)
    const defaultLatitude = 3.8667;
    const defaultLongitude = 11.5167;

    const getWeatherIcon = (weatherCode) => {
        // Map Open-Meteo weather codes to icons
        // Open-Meteo uses WMO weather codes
        if (weatherCode >= 0 && weatherCode <= 3) return sun_icon; // Clear sky
        if (weatherCode >= 45 && weatherCode <= 48) return cloud_icon; // Foggy
        if (weatherCode >= 51 && weatherCode <= 55) return drizzle_icon; // Drizzle
        if (weatherCode >= 56 && weatherCode <= 57) return drizzle_icon; // Freezing drizzle
        if (weatherCode >= 61 && weatherCode <= 65) return rain_icon; // Rain
        if (weatherCode >= 66 && weatherCode <= 67) return rain_icon; // Freezing rain
        if (weatherCode >= 71 && weatherCode <= 75) return snow_icon; // Snow
        if (weatherCode >= 77 && weatherCode <= 77) return snow_icon; // Snow grains
        if (weatherCode >= 80 && weatherCode <= 82) return rain_icon; // Rain showers
        if (weatherCode >= 85 && weatherCode <= 86) return snow_icon; // Snow showers
        if (weatherCode >= 95 && weatherCode <= 99) return rain_icon; // Thunderstorm
        
        return sun_icon; // Default
    }

    const getWeather = async (lat, lon, cityName) => {
        if (!cityName || cityName.trim() === "") {
            alert("Enter City Name");
            return;
        }
        
        setLoading(true);
        setError("");
        
        try {
            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
            );
            
            const data = await response.json();

            if (!response.ok) {
                alert("No weather data found");
                return;
            }

            console.log(data);
            
            const current = data.current;
            const icon = getWeatherIcon(current.weather_code);
            
            setWeatherData({
                humidity: current.relative_humidity_2m,
                windSpeed: current.wind_speed_10m,
                temperature: current.temperature_2m,
                location: cityName,
                icon: icon,
                weatherCode: current.weather_code
            });

        } catch (error) {
            setError("Error fetching weather data");
            console.error("Error in fetching weather data:", error);
        } finally {
            setLoading(false);
        }
    }

    const search = async (cityName) => {
        if (!cityName || cityName.trim() === "") {
            alert("Please enter a city name");
            return;
        }
        
        setCity(cityName);
        
        try {
            // First, get coordinates for the city using geocoding API
            const geocodeResponse = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
            );
            
            const geocodeData = await geocodeResponse.json();
            
            if (geocodeData.results && geocodeData.results.length > 0) {
                const { latitude, longitude } = geocodeData.results[0];
                await getWeather(latitude, longitude, cityName);
            } else {
                alert("City not found. Please try a different city name.");
            }
        } catch (error) {
            setError("Error finding city coordinates");
            console.error("Error in geocoding:", error);
        }
    }

    useEffect(() => {
        // Load default weather on component mount
        search("Yaounde"); // Default city
    }, []);

    return (
        <div className='weather'>
            <div className='search-bar'>
                <input 
                    ref={inputRef} 
                    type="text" 
                    placeholder='Search for a city...' 
                    onKeyPress={(e) => e.key === 'Enter' && search(inputRef.current.value)}
                />
                <img 
                    src={search_icon} 
                    alt="Search" 
                    onClick={() => search(inputRef.current.value)}
                />
            </div>
            
            {loading && <p>Loading weather data...</p>}
            {error && <p className="error">{error}</p>}
            
            {weatherData && !loading && (
                <>
                    <img src={weatherData.icon} alt="Weather" className='weather-icon'/>
                    <p className='temperature'>{Math.round(weatherData.temperature)}°C</p>
                    <p className='location'>{weatherData.location}</p>
                    <div className="weather-data">
                        <div className="col">
                            <img src={humidity_icon} alt="Humidity" height={40} width={40} />
                            <div>
                                <p>{weatherData.humidity}%</p>
                                <span>Humidity</span>
                            </div>
                        </div>

                        <div className="col">
                            <img src={wind_icon} alt="Wind" height={40} width={40} />
                            <div>
                                <p>{Math.round(weatherData.windSpeed)} km/h</p>
                                <span>Wind Speed</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default Weather
