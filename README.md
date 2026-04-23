# WeatherSky Pro 🌦️

A premium, modern weather dashboard built with React, Tailwind CSS, and Node.js.

## Features

- **Real-time Weather**: Current temperature, humidity, wind speed, and more.
- **5-Day Forecast**: Plan ahead with a detailed daily forecast.
- **Geolocation Support**: Automatically detects your city.
- **Dynamic UI**: Backgrounds change based on weather conditions.
- **Search History**: Saves your recent searches locally.
- **Unit Toggle**: Switch between Celsius and Fahrenheit seamlessly.
- **Dark Mode**: Sleek glassmorphism design that respects your preferences.
- **Mobile Responsive**: Fully optimized for all screen sizes.

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, Axios (API Proxy for security).
- **API**: OpenWeatherMap.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenWeatherMap API Key ([Get one here](https://home.openweathermap.org/api_keys))

### Setup Instructions

1. **Clone the repository** (or just use the files provided).
2. **Backend Setup**:
   - Navigate to the `backend` folder.
   - Create a `.env` file from the `.env.example` template.
   - Add your `OPENWEATHER_API_KEY`.
   - Run `npm install`.
3. **Frontend Setup**:
   - Navigate to the `frontend` folder.
   - Run `npm install`.
4. **Run the Application**:
   - From the **root directory**, run:
     ```bash
     npm run start
     ```
   - The frontend will be available at `http://localhost:5173`.
   - The backend proxy will run at `http://localhost:5000`.

## Architecture

- **Security**: API keys are kept on the server-side proxy to prevent exposure in the browser.
- **Performance**: Debounced search input reduces unnecessary API calls.
- **UX**: Skeleton loaders and smooth transitions using Framer Motion provide a premium feel.
- **Storage**: `localStorage` is used to persist recent searches and theme settings.

## License

MIT
