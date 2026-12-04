
function CurrentWeather({weatherData}){
    if(weatherData == null){
        return <p>Search for a city to see its weather.</p>
    }
    console.log("weatherData::", weatherData)

    return(
        <>
        <div className="current-weather">
        <h2 >{weatherData.location.name}, {weatherData.location.region}</h2>
        <div className="temp-main"> {weatherData.current.temp_c}&deg;C </div>
        <p className="condition"> {weatherData.current.condition.text} </p>
        <p className="feels-like"> {weatherData.current.feelslike_c} </p>

        </div>
        </>
    )
}

export default CurrentWeather;