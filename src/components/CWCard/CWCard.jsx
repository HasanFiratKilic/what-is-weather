import React from "react"
import { Player } from "@lottiefiles/react-lottie-player"
import styles from "./CWCard.module.css"
import SunAnimation from "../../assets/Sun.json"
import CloudAnimation from "../../assets/Cloud.json"
import PartlySunnyAnimation from "../../assets/PartlySunny.json"
import SnowAnimation from "../../assets/Snow.json"
import StormAnimation from "../../assets/Storm.json"
import RainAnimation from "../../assets/Rain.json"


function CWCard({ weather }) {


  if (!weather) {
    return <div className={styles.container}>Loading...</div>
  }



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
    Tornado: "Hortum"
  }

  const w_condition = weather.weather?.[0]?.main ?? ""
  const getAnimationData = (asset) => asset?.default || asset
  const animations = {
    Clear: getAnimationData(SunAnimation),
    Clouds: getAnimationData(PartlySunnyAnimation),
    Cloud: getAnimationData(CloudAnimation),
    Snow: getAnimationData(SnowAnimation),
    Storm: getAnimationData(StormAnimation),
    Rain: getAnimationData(RainAnimation),
    Drizzle: getAnimationData(StormAnimation),
    Thunderstorm: getAnimationData(StormAnimation),
  }

  const animationData = animations[w_condition] || getAnimationData(SunAnimation)

  return (
    <div className={styles.container}>

      <h1 >{weather.name}</h1>
      <div className={styles.bodyContainer}>
        <div >

          <Player autoplay loop src={animationData} className={styles.animation} />
          <p>{tr_weather[w_condition]}</p>
        </div>
        <div className={styles.bottumBody}>
          <div className={styles.stats}>
            <div className={styles.statRow}>
              <span className={styles.label}>Anlık sıcaklık:</span>
              <span className={styles.value}>{weather.main.temp}</span>
            </div>
            <div className={styles.statRow}>
              <span className={styles.label}>Hissedilen sıcaklık:</span>
              <span className={styles.value}>{weather.main.feels_like}</span>
            </div>
            <div className={styles.statRow}>
              <span className={styles.label}>En düşük sıcaklık:</span>
              <span className={styles.value}>{weather.main.temp_min}</span>
            </div>
            <div className={styles.statRow}>
              <span className={styles.label}>En yüksek sıcaklık:</span>
              <span className={styles.value}>{weather.main.temp_max}</span>
            </div>
            <div className={styles.statRow}>
              <span className={styles.label}>Nem:</span>
              <span className={styles.value}>{weather.main.humidity}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CWCard
