import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: BASE_URL,
});

export const fetchCurrentWeather = async (params) => {
  const { city, lat, lon, units = 'metric' } = params;
  const queryParams = city ? { city, units } : { lat, lon, units };
  
  const response = await apiClient.get('/weather', {
    params: queryParams,
  });
  return response.data;
};

export const fetchFiveDayForecast = async (params) => {
  const { city, lat, lon, units = 'metric' } = params;
  const queryParams = city ? { city, units } : { lat, lon, units };

  const response = await apiClient.get('/forecast', {
    params: queryParams,
  });
  return response.data;
};
