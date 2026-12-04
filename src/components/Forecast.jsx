 import Sunny from "./sunny.png";
 import Rainy from "./rainy-day.png";
 import Cloudy from "./cloudy.png";

 
 function Forecast({weatherData}){

    if (!weatherData) return null;
    const forecastDays = weatherData.forecast.forecastday;
    

    return(
       
        <div className="forecast">

           {forecastDays.map((day) => (
              <div className="forecast-card" key={day.date}>

              <span>{day.date}</span>

              <img
                src={`https://${day.day.condition.icon}`}
                alt={day.day.condition.text}
                height={40}
              />

             <h2>{day.day.avgtemp_c}&deg;C</h2>

             <span>{day.day.condition.text}</span>

          </div>
        )
    )
}

        </div>
        

    );
 }


 export default Forecast;