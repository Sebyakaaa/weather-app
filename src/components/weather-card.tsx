import React, { useState } from 'react';
import { getWeather } from './weather-api';
import CardItem from './card-item';

interface WeatherData {
    temperature: string;
    temperatureF: string;
    city: string;
    condition: string;
}

const WeatherCard: React.FC = () => {
    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [city, setCity] = useState('');
    const [showLoader, setShowLoader] = useState(false);
    const [error, setError] = useState<string | null>(null);

    console.log(weatherData)

    const handleClick = async () => {
        setShowLoader(true);
        setWeatherData(null);
        setError(null);
        try {
            const weatherInfo = await getWeather(city);
            setWeatherData(weatherInfo!);
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            }
        }
        finally { setShowLoader(false) }
    }

    const handleReset = () => {
        setWeatherData(null);
        setCity('');
        setError(null);
    }

    return (
        <div className="weather-card">
            <input value={city} onChange={(e) => setCity(e.target.value)} style={{ marginRight: '20px' }} type="text" placeholder='Enter the city' />
            <button style={{ marginBottom: '20px', marginRight: '20px' }} onClick={handleClick}>Get Weather</button>
            <button onClick={handleReset}>Reset</button>
            {showLoader && <div className="loader"></div>}
            {error && <div style={{ color: 'red' }}>{error}</div>}
            {weatherData && !showLoader && (
                <>  <div>Location</div>
                    <CardItem>{weatherData.city}</CardItem>
                    <div>Temperature</div>
                    <CardItem>{weatherData.temperature}°C / {weatherData.temperatureF}°F</CardItem>
                    <div>Condition</div>
                    <CardItem>{weatherData.condition}</CardItem>
                </>
            )}
        </div>
    );
};

export default WeatherCard;

function setError(message: any) {
    throw new Error('Function not implemented.');
}
