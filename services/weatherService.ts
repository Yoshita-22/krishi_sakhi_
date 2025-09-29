import { Weather } from '../types';

// NOTE: This API key is a placeholder and should be replaced with a real key
// stored securely in an environment variable.
const API_KEY = process.env.WEATHER_API_KEY || 'YOUR_OPENWEATHERMAP_API_KEY';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Mock data to use if API call fails or key is not provided
const mockWeatherData: Weather = {
  temp: 28,
  description: 'scattered clouds',
  icon: '03d',
};

export const getWeatherByLocation = async (location: string): Promise<Weather> => {
    if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
        console.warn("Weather API key not found. Using mock data.");
        return mockWeatherData;
    }

    try {
        const response = await fetch(`${API_URL}?q=${location}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error(`Weather API request failed with status ${response.status}`);
        }
        const data = await response.json();

        if (!data.main || !data.weather || data.weather.length === 0) {
          throw new Error('Invalid data structure from Weather API');
        }

        return {
            temp: data.main.temp,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
        };
    } catch (error) {
        console.error("Error fetching weather data:", error);
        console.warn("Falling back to mock weather data.");
        return mockWeatherData; // Fallback to mock data on error
    }
};