import React from "react";
import styles from "./CurrentWeather.module.css"
import CWCard from "../CWCard/CWCard";


function CurrentWeather({weather}){
    if (!weather) {
        return <div className={styles.container}>Loading...</div>
    }

    

    return(
        <div className={styles.container}> 
            
            <CWCard weather={weather}/>
        </div>
    )
}

export default CurrentWeather