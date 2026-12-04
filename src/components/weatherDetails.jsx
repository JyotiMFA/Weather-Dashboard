import Humidity from "./humidity.png";
import Wind from "./wind.png";
import Celcius from "./celcius.png";



function WeatherDetails({weatherData}){

    if (!weatherData) return null;



    return(
        <>
        <div className="weather-details">
            {/* humidity */}
            <div className="humidity">
                <img src={Humidity} alt="humidity" height={40}/>
                <h2> {weatherData.current.humidity}</h2>
                <span>Humidity</span>

            </div>

           {/* wind */}
            <div className="wind">
                <img src={Wind} alt="wind" height={40} />
                <h2>{weatherData.current.wind_kph}</h2>
                <span>Wind Speed</span>

            </div>

            {/* Celcius */}
            <div className="celcius">
                <img src={Celcius} alt="celcius" height={40} />
                <h2>{weatherData.current.feelslike_c}&deg;C</h2>

            </div>

        </div>
        </>
    )
}


export default WeatherDetails;