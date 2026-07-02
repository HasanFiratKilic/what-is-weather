import { useState, useEffect } from 'react'
import styles from './App.module.css'
import axios from 'axios'
import CurrentWeather from './components/CurrentWeather/CurrentWeather'
import SearchCity from './components/CurrentWeather/SearchCity/SearchCity'
import { useCity } from './components/context/CityContext'
import Forecasts from './components/Forecasts/Forecasts'

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {

  const [weather, setWeather] = useState()
  const {city,changeCity} = useCity()
  const [forecast, setForecast] = useState([]);

  

  useEffect(() => {
    if (!city || !WEATHER_API_KEY) return;

    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric&lang=tr`)
      .then((response) => setWeather(response.data))
      .then(()=>changeCity(""))
      .catch((err) => console.log(err));

    axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric&lang=tr`)
      .then((response) => {
        
        const dailyData = response.data.list.filter((reading) => 
          reading.dt_txt.includes("12:00:00")
        );
        setForecast(dailyData);
      })
      .catch((err) => console.log(err));

  }, [city, WEATHER_API_KEY]);



  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <CurrentWeather weather={weather} />
      </section>
      <aside className={styles.side}>
        <SearchCity />
        <Forecasts forecast={forecast} />
      </aside>
    </div>
  )
}

export default App
