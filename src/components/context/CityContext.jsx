import React,{createContext,useState,useContext,useEffect, } from "react";

const CityContext = createContext(undefined);

export const CityProvider = ({children})=>{
    const [city,setCity] = useState("samsun");


    const changeCity = (item)=>{
        setCity(item);
    }

    const value = {
        city,
        changeCity
    }

    return(
        <CityContext.Provider value={value}>
            {children}
        </CityContext.Provider>
    )
}

export const useCity =()=>{
        const context = useContext(CityContext);

        return context
}
