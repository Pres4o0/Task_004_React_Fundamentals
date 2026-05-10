import { useState, useEffect } from 'react';

function WeatherApp() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchWeather = async () => {
        if (!city) return;

        setLoading(true);
        setError(null);

        try {
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();

            if (!geoData.results) {
                throw new Error('City not found!');
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            const weatherData = await weatherRes.json();

            setWeather ({
                cityName: name,
                country: country,
                temp: weatherData.current_weather.temperature,
                wind: weatherData.current_weather.windspeed
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <h2>Weather App</h2>

            <input type='text' value={city} onChange={(e) => setCity(e.target.value)} placeholder='Enter a city name' />
            <button onClick={fetchWeather}>Find</button>

            <hr />
            
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {weather && !loading && (
                <div>
                    <h3>{weather.cityName}, {weather.country}</h3>
                    <p>Temp: {weather.temp}°C</p>
                    <p>Wind: {weather.wind} km/h</p>
                </div>
            )}

            {!weather && !loading && !error && <p>Enter a city to see the weather.</p>}
        </>
    )
}
export default WeatherApp;