import { useState } from "react";
import SearchBar from "./components/searchBar";
import Header from "./components/Header";
import CurrentWeather from "./components/currentWeather";
import WeatherDetails from "./components/weatherDetails";
import Forecast from "./components/Forecast";
import './App.css';
import { getWeather } from "./services/weatherService";



 function App(){

  const [weatherData, setWeatherData] = useState(null);

  //Its responsibility is to receive the city name and country and eventually call our API.
 async function handleSearch(cityName, countryName){
  //combining two separate values into one string.
    const location = `${cityName}, ${countryName}`;   //It uses backticks and ${} to insert JavaScript variables into a string.
    const data = await getWeather(location);   //Calling the API function

    setWeatherData(data);   //Updating the state
  }


  return(
    <div className="app-container">
    <Header />

    {/* We are passing the App.jsx function to SearchBar through a prop called onSearch. */}
    
   <SearchBar
   //onSearch:	Name of the prop ||  handleSearch:	Function created inside App.jsx
   onSearch = {handleSearch}
    />
   <CurrentWeather 
   weatherData = {weatherData}
   />
   <WeatherDetails 
   weatherData = {weatherData}
   />
   <Forecast 
   weatherData={weatherData}
   />
 
  </div>
   );
}

export default App;