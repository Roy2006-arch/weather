import { useState, useCallback } from 'react';
import { fetchCurrentWeather, fetchFiveDayForecast } from '../api/weatherApi';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('metric'); // 'metric' or 'imperial'

  const fetchWeather = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch both current weather and forecast in parallel
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeather(params),
        fetchFiveDayForecast(params),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      
      // Persist city search to localStorage for history
      if (params.city) {
        saveRecentSearch(params.city);
      }
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError(err.response?.data?.message || 'Failed to fetch weather data. Please check the city name.');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveRecentSearch = (city) => {
    const recent = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    const updated = [city, ...recent.filter((c) => c.toLowerCase() !== city.toLowerCase())].slice(0, 5);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const getRecentSearches = () => {
    return JSON.parse(localStorage.getItem('recentSearches') || '[]');
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'metric' ? 'imperial' : 'metric'));
  };

  return {
    weather,
    forecast,
    loading,
    error,
    unit,
    fetchWeather,
    toggleUnit,
    getRecentSearches,
  };
};
