# 🌤️ Weather App

A modern, responsive weather application built with React that provides real-time weather information for any city in the world.

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Real-time temperature display
- 💧 Humidity information
- 💨 Wind speed data
- 🌤️ Dynamic weather icons based on conditions
- 📱 Responsive design
- ⚡ Fast and lightweight

## 🚀 Quick Start

### Prerequisites

- Node.js (version 16 or higher)
- npm 

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd Weather-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will open automatically in your default browser

## 🎯 How to Use

1. **Default View**: The app loads with weather data for "Yaounde" by default
2. **Search for a City**: 
   - Type any city name in the search bar
   - Press Enter or click the search icon
   - View real-time weather data for that location
3. **Weather Information Displayed**:
   - Current temperature in Celsius
   - Humidity percentage
   - Wind speed in km/h
   - Weather condition icon

## 🔧 API Used

This weather app uses the **Open-Meteo API** - a free, open-source weather API.

### API Endpoints Used:

1. **Weather Forecast API**
   - URL: `https://api.open-meteo.com/v1/forecast`
   - Provides current weather data including temperature, humidity, wind speed, and weather codes

2. **Geocoding API**
   - URL: `https://geocoding-api.open-meteo.com/v1/search`
   - Converts city names to geographic coordinates (latitude/longitude)

### API Features:
- ✅ **No API key required**
- ✅ **Free for non-commercial use**
- ✅ **High-resolution weather data (1-11 km)**
- ✅ **Global coverage**
- ✅ **Real-time updates**
- ✅ **80+ years of historical data available**

For more information, visit: [https://open-meteo.com](https://open-meteo.com)

## 🛠️ Built With

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **Open-Meteo API** - Weather data provider
- **CSS3** - Styling and animations

## 📁 Project Structure

```
Weather-App/
├── src/
│   ├── components/
│   │   ├── Weather.jsx      # Main weather component
│   │   └── Weather.css      # Weather component styles
│   ├── assets/              # Weather icons and images
│   ├── App.jsx              # Main app component
│   └── main.jsx             # App entry point
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
└── README.md               # This file
```



## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the browser console for error messages
2. Ensure you have a stable internet connection
3. Verify the city name spelling
4. Open an issue in the repository

---

**Happy Weather Tracking! ☀️🌧️❄️**
