import React, { useState } from "react";
import { useCity } from "../../context/CityContext";
import styles from "./SearchCity.module.css";

function SearchCity() {
    const [searchValue, setSearchValue] = useState("");
    const { changeCity } = useCity();

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (!searchValue.trim()) return;

            changeCity(searchValue.trim());
            setSearchValue("");
        }
    }

    return (
        <div className={styles.wrapper}>
            <input
                className={styles.input}
                placeholder="Şehir girin ve Enter'a basın"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={handleKeyDown}
            />
        </div>
    );
}

export default SearchCity;