import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Sun, 
  Moon, 
  Wind, 
  Droplets, 
  Thermometer, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudSnow,
  MapPin,
  Calendar,
  Eye,
  Navigation,
  MoreHorizontal,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from './hooks/useWeather';

const WeatherDashboardUI = () => {
  const { 
    weather, 
    forecast, 
    loading, 
    error, 
    unit, 
    fetchWeather, 
    toggleUnit, 
    getRecentSearches 
  } = useWeather();

  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);

  const [locationError, setLocationError] = useState(null);

  // Auto-detect location on mount
  useEffect(() => {
    const detectLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            fetchWeather({ 
              lat: position.coords.latitude, 
              lon: position.coords.longitude 
            });
            setLocationError(null);
          },
          (err) => {
            console.warn('Geolocation error:', err);
            fetchWeather({ city: 'New York' });
            if (err.code === 1) {
              setLocationError('Location permission denied. Please enable it in your browser settings.');
            } else {
              setLocationError('Could not determine your location. Showing New York instead.');
            }
          }
        );
      } else {
        fetchWeather({ city: 'New York' });
        setLocationError('Geolocation is not supported by your browser.');
      }
    };

    detectLocation();
    setRecentSearches(getRecentSearches());
  }, [fetchWeather]);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      fetchWeather({ city: searchQuery });
      setRecentSearches(getRecentSearches());
      setLocationError(null);
    }
  };

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          fetchWeather({ lat: pos.coords.latitude, lon: pos.coords.longitude });
          setLocationError(null);
        },
        (err) => {
          console.error(err);
          if (err.code === 1) {
            alert('Location access was denied. Please check your browser site permissions.');
          }
        }
      );
    }
  };

  // Helper to format temperature
  const formatTemp = (temp) => {
    if (temp === undefined) return '--';
    return Math.round(temp);
  };

  // Helper to get styled weather icon
  const getWeatherIcon = (iconCode, size = "w-8 h-8") => {
    const iconMap = {
      '01d': <Sun className={`${size} text-yellow-400 fill-yellow-400/20`} />,
      '01n': <Moon className={`${size} text-indigo-300 fill-indigo-300/20`} />,
      '02d': <Cloud className={`${size} text-blue-300`} />,
      '02n': <Cloud className={`${size} text-slate-400`} />,
      '03d': <Cloud className={`${size} text-slate-300`} />,
      '03n': <Cloud className={`${size} text-slate-500`} />,
      '04d': <Cloud className={`${size} text-slate-400`} />,
      '04n': <Cloud className={`${size} text-slate-600`} />,
      '09d': <CloudRain className={`${size} text-blue-400`} />,
      '09n': <CloudRain className={`${size} text-indigo-400`} />,
      '10d': <CloudRain className={`${size} text-blue-500`} />,
      '10n': <CloudRain className={`${size} text-indigo-500`} />,
      '11d': <CloudLightning className={`${size} text-purple-400`} />,
      '11n': <CloudLightning className={`${size} text-purple-600`} />,
      '13d': <CloudSnow className={`${size} text-cyan-200`} />,
      '13n': <CloudSnow className={`${size} text-cyan-400`} />,
      '50d': <Wind className={`${size} text-slate-300`} />,
      '50n': <Wind className={`${size} text-slate-500`} />,
    };

    return iconMap[iconCode] || <Cloud className={`${size} text-slate-400`} />;
  };



  // Helper to get background glow colors based on weather
  const getBackgroundColors = () => {
    if (!weather) return isDarkMode ? 'from-blue-600 to-purple-600' : 'from-blue-300 to-purple-300';
    const condition = weather.weather[0]?.main.toLowerCase();
    
    if (condition.includes('clear')) return isDarkMode ? 'from-orange-600/20 to-blue-600/20' : 'from-yellow-200 to-blue-200';
    if (condition.includes('cloud')) return isDarkMode ? 'from-slate-600/20 to-blue-600/20' : 'from-slate-200 to-blue-200';
    if (condition.includes('rain')) return isDarkMode ? 'from-blue-800/20 to-indigo-900/20' : 'from-blue-300 to-indigo-300';
    if (condition.includes('storm')) return isDarkMode ? 'from-purple-800/20 to-indigo-900/20' : 'from-purple-300 to-indigo-300';
    if (condition.includes('snow')) return isDarkMode ? 'from-cyan-600/20 to-slate-400/20' : 'from-cyan-100 to-slate-100';
    
    return isDarkMode ? 'from-blue-600/20 to-purple-600/20' : 'from-blue-300 to-purple-300';
  };

  const conditionColor = () => {
    if (!weather) return '';
    const condition = weather.weather[0]?.main.toLowerCase();
    if (condition.includes('clear')) return 'text-yellow-500';
    if (condition.includes('cloud')) return 'text-blue-400';
    if (condition.includes('rain')) return 'text-blue-500';
    if (condition.includes('storm')) return 'text-purple-500';
    return '';
  };

  return (
    <div className={`min-h-screen transition-colors duration-1000 font-sans ${isDarkMode ? 'bg-[#0a0a0c] text-white' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full blur-[120px] transition-all duration-1000 opacity-30 bg-gradient-to-br ${getBackgroundColors()}`}></div>
        <div className={`absolute top-1/2 -right-24 w-[400px] h-[400px] rounded-full blur-[120px] transition-all duration-1000 opacity-20 bg-gradient-to-tr ${getBackgroundColors()}`}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-6 md:px-8 md:py-10">
        {/* Top Header Section */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className={`p-2.5 rounded-2xl ${isDarkMode ? 'bg-white/10 border-white/10' : 'bg-blue-600 border-blue-500'} border shadow-xl`}>
              <Cloud className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">SkyVista</h1>
              <p className={`text-[10px] uppercase tracking-widest font-bold ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>Weather Analytics</p>
            </div>
          </motion.div>

          <div className="flex-1 max-w-xl w-full">
            <div className={`relative group transition-all duration-300 ${isDarkMode ? 'bg-white/5 border-white/10 focus-within:bg-white/10' : 'bg-white border-slate-200 shadow-sm focus-within:shadow-md'} border rounded-2xl overflow-hidden`}>
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDarkMode ? 'text-white/30' : 'text-slate-400'}`} />
              <input 
                type="text" 
                placeholder="Search city, state or country..."
                className="w-full bg-transparent py-4 pl-12 pr-4 outline-none text-sm font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
              <button 
                onClick={requestLocation}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-lg transition-colors"
                title="Use current location"
              >
                <Navigation className={`w-4 h-4 ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`p-3.5 rounded-2xl border ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-200 hover:bg-slate-50'} transition-all shadow-sm`}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </motion.button>
            <div className={`w-10 h-10 rounded-2xl overflow-hidden border ${isDarkMode ? 'border-white/10' : 'border-slate-200'}`}>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="profile" />
            </div>
          </div>
        </header>

        {locationError && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-2xl border ${isDarkMode ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' : 'bg-orange-50 border-orange-100 text-orange-700'} flex items-center gap-3 text-sm font-medium`}
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{locationError}</span>
            <button 
              onClick={requestLocation}
              className="ml-auto underline underline-offset-4 hover:no-underline"
            >
              Try again
            </button>
          </motion.div>
        )}

        <main className="min-h-[600px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-40"
              >
                <Loader2 className="w-16 h-16 text-blue-500 animate-spin opacity-40" />
                <p className={`mt-4 font-bold tracking-widest uppercase text-xs ${isDarkMode ? 'text-white/20' : 'text-slate-300'}`}>Syncing Sky Data...</p>
              </motion.div>
            ) : error ? (
              <motion.div 
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex flex-col items-center justify-center py-20 rounded-[2.5rem] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl'} p-12 max-w-2xl mx-auto text-center`}
              >
                <AlertCircle className="w-20 h-20 text-red-500/20 mb-6" />
                <h2 className="text-3xl font-black mb-4">Location Lost</h2>
                <p className={`text-lg mb-8 leading-relaxed ${isDarkMode ? 'text-white/60' : 'text-slate-500'}`}>{error}</p>
                <button 
                  onClick={() => fetchWeather({ city: 'London' })}
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl hover:bg-blue-700 transition-colors"
                >
                  Try London Instead
                </button>
              </motion.div>
            ) : weather ? (
              <motion.div 
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Main Weather Card */}
                <div className="lg:col-span-8 space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`relative overflow-hidden rounded-[2.5rem] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'} p-8 md:p-12`}
                  >
                    <div className="relative z-10">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full w-fit bg-blue-500/10 text-blue-500 border border-blue-500/20">
                            <MapPin className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase tracking-wider">{weather.name}, {weather.sys?.country}</span>
                          </div>
                          <div>
                            <h2 className="text-7xl md:text-8xl font-black tracking-tighter mb-2">
                              {formatTemp(weather.main?.temp)}°
                            </h2>
                            <p className={`text-xl md:text-2xl font-bold ${conditionColor()} capitalize`}>
                              {weather.weather[0]?.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 py-2">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 opacity-40" />
                              <span className="text-sm font-medium opacity-60">
                                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </span>
                            </div>
                            <div className="w-1 h-1 rounded-full bg-white/20" />
                            <div className="flex items-center gap-2 text-sm font-bold text-blue-500">
                              <span>H: {formatTemp(weather.main?.temp_max)}°</span>
                              <span className="opacity-40">L: {formatTemp(weather.main?.temp_min)}°</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-center md:items-end justify-center">
                          <div className={`p-8 rounded-[2.5rem] ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'} border shadow-inner group transition-all hover:scale-105`}>
                            {getWeatherIcon(weather.weather[0]?.icon, "w-20 h-20")}
                          </div>
                          <p className={`mt-4 text-sm font-medium italic opacity-60 text-center md:text-right max-w-[200px]`}>
                            "Expect {weather.weather[0]?.main.toLowerCase()} conditions today."
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                        <StatCard icon={Wind} label="Wind Speed" value={`${weather.wind?.speed} m/s`} isDark={isDarkMode} />
                        <StatCard icon={Droplets} label="Humidity" value={`${weather.main?.humidity}%`} isDark={isDarkMode} />
                        <StatCard icon={Eye} label="Visibility" value={`${(weather.visibility / 1000).toFixed(1)} km`} isDark={isDarkMode} />
                        <StatCard icon={Navigation} label="Pressure" value={`${weather.main?.pressure} hPa`} isDark={isDarkMode} />
                      </div>
                    </div>

                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
                  </motion.div>

                  {/* 5-Day Forecast */}
                  {forecast && (
                    <section>
                      <div className="flex items-center justify-between mb-6 px-2">
                        <h3 className="text-xl font-bold tracking-tight">5-Day Forecast</h3>
                        <div className="h-px flex-1 mx-6 bg-white/5" />
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {forecast.list.filter((_, i) => i % 8 === 0).map((day, index) => (
                          <motion.div
                            key={day.dt}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className={`p-6 rounded-3xl border ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-200 hover:shadow-lg shadow-slate-200/40'} transition-all flex flex-col items-center gap-4 cursor-pointer`}
                          >
                            <p className={`text-sm font-bold uppercase tracking-widest ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>
                              {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                            </p>
                            <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-white/5' : 'bg-slate-50'} border ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
                              {getWeatherIcon(day.weather[0].icon, "w-10 h-10")}
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-black">{formatTemp(day.main.temp)}°</p>
                              <p className={`text-[10px] font-bold uppercase tracking-tighter ${isDarkMode ? 'text-blue-400' : 'text-blue-500'}`}>{day.weather[0].main}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Sidebar Section */}
                <aside className="lg:col-span-4 space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-8 rounded-[2.5rem] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}
                  >
                    <h3 className="text-xl font-bold mb-6">Detailed Stats</h3>
                    <div className="space-y-4">
                      <DetailedStat 
                        label="Feels Like" 
                        value={`${formatTemp(weather.main?.feels_like)}°`} 
                        progress={Math.min(100, (weather.main?.feels_like + 20) * 2)} 
                        color="bg-orange-400" 
                        isDark={isDarkMode} 
                      />
                      <DetailedStat 
                        label="Humidity" 
                        value={`${weather.main?.humidity}%`} 
                        progress={weather.main?.humidity} 
                        color="bg-blue-400" 
                        isDark={isDarkMode} 
                      />
                      <DetailedStat 
                        label="Cloudiness" 
                        value={`${weather.clouds?.all}%`} 
                        progress={weather.clouds?.all} 
                        color="bg-slate-400" 
                        isDark={isDarkMode} 
                      />
                    </div>

                    <div className={`mt-10 p-6 rounded-3xl ${isDarkMode ? 'bg-gradient-to-br from-blue-600 to-indigo-700' : 'bg-gradient-to-br from-blue-500 to-indigo-600'} text-white relative overflow-hidden group`}>
                      <div className="relative z-10">
                        <h4 className="font-bold text-lg mb-2">Solar Cycle</h4>
                        <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold opacity-60 mb-1">
                          <span>Sunrise</span>
                          <span>Sunset</span>
                        </div>
                        <div className="flex justify-between font-black text-sm">
                          <span>{new Date(weather.sys?.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          <span>{new Date(weather.sys?.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                      <Sun className="absolute -bottom-4 -right-4 w-24 h-24 text-white/10 group-hover:rotate-90 transition-transform duration-1000" />
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`p-8 rounded-[2.5rem] border ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl shadow-slate-200/50'}`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold">Recent Cities</h3>
                      <button onClick={() => setRecentSearches(getRecentSearches())} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                        <MoreHorizontal className="w-5 h-5 opacity-40" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      {recentSearches.length > 0 ? recentSearches.map((city) => (
                        <div 
                          key={city} 
                          onClick={() => {
                            setSearchQuery(city);
                            fetchWeather({ city });
                          }}
                          className={`flex items-center justify-between p-4 rounded-2xl ${isDarkMode ? 'hover:bg-white/5' : 'hover:bg-slate-50'} transition-all cursor-pointer group`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isDarkMode ? 'bg-white/10' : 'bg-slate-100'}`}>
                              <MapPin className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="font-bold">{city}</span>
                          </div>
                        </div>
                      )) : (
                        <p className={`text-xs font-bold text-center py-4 opacity-30 uppercase tracking-widest`}>No search history</p>
                      )}
                    </div>
                  </motion.div>
                </aside>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </main>

        <footer className="mt-16 py-8 border-t border-white/10 text-center">
          <p className={`text-xs font-bold uppercase tracking-[0.3em] ${isDarkMode ? 'text-white/20' : 'text-slate-300'}`}>
            Built with React & Tailwind CSS • 2023
          </p>
        </footer>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, isDark }) => (
  <div className={`p-5 rounded-3xl ${isDark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'} border flex flex-col gap-2 transition-all hover:border-blue-500/30 group`}>
    <Icon className={`w-5 h-5 ${isDark ? 'text-white/40' : 'text-slate-400'} group-hover:text-blue-500 transition-colors`} />
    <div>
      <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-white/30' : 'text-slate-400'}`}>{label}</p>
      <p className="text-lg font-black">{value}</p>
    </div>
  </div>
);

const DetailedStat = ({ label, value, progress, color, isDark }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-end">
      <p className={`text-xs font-bold ${isDark ? 'text-white/40' : 'text-slate-400'}`}>{label}</p>
      <p className="text-sm font-black">{value}</p>
    </div>
    <div className={`h-1.5 w-full ${isDark ? 'bg-white/10' : 'bg-slate-100'} rounded-full overflow-hidden`}>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full ${color} rounded-full`}
      />
    </div>
  </div>
);

export default WeatherDashboardUI;
