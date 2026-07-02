import React from "react";
import styles from "./ForecastCard.module.css"
import { TiWeatherCloudy } from "react-icons/ti";
import { TiWeatherDownpour } from "react-icons/ti";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { TiWeatherShower } from "react-icons/ti";
import { TiWeatherSnow } from "react-icons/ti";
import { TiWeatherStormy } from "react-icons/ti";
import { TiWeatherSunny } from "react-icons/ti";
import { TiWeatherWindy } from "react-icons/ti";

function ForecastCard({ forecast }) {
    console.log(forecast.weather[0].main)

    const date = new Date(forecast.dt_txt.split(' ')[0]);
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');

    const result = `${day}-${month}`;
    console.log(result)

    const tr_weather = {
        Thunderstorm: "Gök gürültülü fırtına",
        Drizzle: "Çiseli",
        Rain: "Yağmulu",
        Snow: "Kar",
        Clear: "Güneşli",
        Clouds: "Bulutlu",
        Mist: "Puslu",
        Smoke: "Dumanlı",
        Haze: "Hafif sis",
        Dust: "Tozlu",
        Fog: "Sisli",
        Sand: "Kum fırtınası",
        Ash: "Volkanik kül",
        Squall: "Boran / Ani fırtına",
        Tornado: "Hortum",
        Storm: "Fırtına"
    }

    const weatherIconMap = {
        Clear: TiWeatherSunny,
        Clouds: TiWeatherCloudy,
        Rain: TiWeatherShower,
        Snow: TiWeatherSnow,
        Storm: TiWeatherStormy,
        Windy: TiWeatherWindy,

    };

    const WeatherIcon = ({ condition, size = 32 }) => {
        // Seçilen component veya varsayılan olarak sunny
        const IconComponent = weatherIconMap[condition] || TiWeatherSunny;

        return <IconComponent size={size} />;
    };


    return (
        <div className={styles.container}>
            <span className={styles.status}>{tr_weather[forecast.weather[0].main]}</span>
            <WeatherIcon condition={forecast.weather[0].main} size={48} color="#f39c12" />
            <span className={styles.temp}>{Math.round(forecast.main.temp)}°C</span>
            <span className={styles.date}>{result}</span>
        </div>
    )
}

export default ForecastCard;