import React from "react";
import { useState } from "react";


//We receive that function using props destructuring.
function SearchBar ({onSearch}){
    const [cityName, setCityName] = useState("");
    const [countryName, setCountryName] = useState("India");
   
    //Its responsibility is to collect the city name, country and send it to App.jsx.
function handleSearch(){
   onSearch(cityName, countryName);
 
}


 
    return(
    
    <div className="search-section">
        <input 
        type="text"
        className="search-bar"
        placeholder="Enter a city..."
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        />

        <select 
        className="select-country" 
        value={countryName}
        onChange={(e) => setCountryName(e.target.value)}
        >
            
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Japan">Japan</option>
            <option value="Australia">Australia</option>
            <option value="Canada">Canada</option>
        </select>
   
    <button
     type="button"
      className="search-btn"
       onClick= {handleSearch}
      >
        Search
    </button>
    </div>

   
    );
  
};

export default SearchBar;