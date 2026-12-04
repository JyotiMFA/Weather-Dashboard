
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

console.log("API key loaded:", Boolean(API_KEY));

 export async function getWeather(location) {
    //created the URL containing our API key and city name.
    const url= `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(location)}&days=3`;

    //We send a request to that URL using fetch()
    const response = await fetch(url);
  
      if(!response.ok ){
          throw new Error("Invalid city name or unable to fetch weather data.")
      }

    //Convert the API response into JSON.
    const data = await response.json();
    return data;
}

// `https://api.weatherapi.com/v1/forecast.json?key=c66b888d57394900aed74417260112&q=Mumbai&days=3

// https://api.openweathermap.org/v1/forecast.json?key=03b592452bca8e9a1863dc85377b97e8&q=Delhi&days=3

//api.openweathermap.org/data/2.5/weather?q=London,uk&APPID=03b592452bca8e9a1863dc85377b97e8
// api.openweathermap.org/data/2.5/weather?q=Delhi,india&APPID=03b592452bca8e9a1863dc85377b97e8