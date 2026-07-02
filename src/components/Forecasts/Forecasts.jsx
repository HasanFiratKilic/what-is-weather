import React from "react";
import ForecastCard from "../ForecastCard/ForecastCard"
import styles from "./Forecasts.module.css"

function Forecasts({forecast}) {
    return (
        <div className={styles.container}>
            {forecast.map((item,index)=> <div key={index}><ForecastCard forecast={item}/></div>)}


        </div>
    )
}

export default Forecasts