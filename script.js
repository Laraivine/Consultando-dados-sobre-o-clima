const apiKey = "2470946894e0451ea9c162630251508"
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-btn");
const weatherCard = document.getElementById("weather-card");
const cityName = document.getElementById("city-name");
const localTime = document.getElementById("local-time");
const Temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feels-like");
const Humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const Pressure = document.getElementById("pressure");
const Visibility = document.getElementById("visibility");
const uvIndex = document.getElementById("uv-index");
const wheatherResult = document.getElementById("weather-result");

async function getCityData(city) {
    try{
        const resposta = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no&lang=pt`)

        if(!resposta.ok){
            throw new Error("Cidade não encontrada");
        }

        const dadosCity = await resposta.json();
        renderCityData(dadosCity)
    }catch(error){
        console.error("Error ao buscar cidade: ", error.menssage);
        wheatherResult.classList.add("hidden")
    }
}

function renderCityData(cityData){
    cityName.textContent = `${cityData.current.name}`
    localTime.textContent = `${cityData.current.localtime}`
    Temperature.textContent = `${cityData.current.temp_c} ºC`
    feelsLike.textContent = `${cityData.current.feelslike_c} ºC`
    Humidity.textContent = `${cityData.current.humidity}`
    windSpeed.textContent = `${cityData.current.wind_kph}`
    Pressure.textContent = `${cityData.current.pressure_mb}`
    Visibility.textContent = `${cityData.current.vis_km}`
    uvIndex.textContent = `${cityData.current.uv}`
    wheatherResult.classList.remove("hidden")
}

searchButton.addEventListener("click", () => {
    const cityNameOrdl = cityInput.ariaValueMax.toLowerCase().trim();

    if(cityNameOrdl){
        getCityData(cityNameOrdl)
    }
})

