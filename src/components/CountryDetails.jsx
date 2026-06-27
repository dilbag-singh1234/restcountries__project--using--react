import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import {ThemeContext} from "../contexts/ThemeContext";


export default function CountryDetails() {
  const [countryData, setCountryData] = useState(null);
  const params = useParams();
  const {state} = useLocation()
  console.log(state)
  const [isDark]= useContext(ThemeContext)
         
  const name = params.country;
  function updatecountryData(data){
      setCountryData({
          name: data.name.common,
          nativename: Object.values(data.name.nativeName)[0].common,
          population: data.population,
          region: data.region,
          subregion: data.subregion,
          capital: data.capital[0],
          flag: data.flags.png,
          currency: Object.values(data.currencies)[0].name,
          tld: data.tld[0],
          language: Object.values(data.languages).join(" "),
          
        })
     
        
  }

  useEffect(() => {

    if(state){
      updatecountryData(state)
      return
    }
    fetch(` https://restcountries.com/v3.1/name/${name}`)
      .then((res) => res.json())
      .then(([data]) => {
      updatecountryData(data)

  
        
      

      });
  }, [name]);

  return countryData === null ? (
    "loading...."
  ) : (
    <>
    <main className={`${isDark?'dark':''}`}>
      <div
        onClick={() => {
          history.back();
        }}
        className="image-container"
      >
        <img src="https://cdn-icons-png.flaticon.com/512/109/109618.png" />
        <p>Back</p>
      </div>
      
      <div className="country-details">
        <div>
          <h1>{countryData.name}</h1>
          <p>
            <b>Native Name: {countryData.nativename} </b>
          </p>
          <p>
            <b>Population: {countryData.population}</b>
          </p>
          <p>
            <b>Region: {countryData.region}</b>
          </p>
          <p>
            <b>Sub Region: {countryData.subregion}</b>
          </p>
          <p>
            <b>Capital: {countryData.capital}</b>
          </p>
          <p>
            <b>Top Level Domain: {countryData.tld}</b>
          </p>
          <p>
            <b>Currencies: {countryData.currency}</b>
          </p>
          <p>
            <b>Languages: {countryData.language}</b>
          </p>
        
        </div>
        <div>
          <img src={countryData.flag} alt="flag" />
        </div>
      </div>
      </main>
    </>
  );
}
