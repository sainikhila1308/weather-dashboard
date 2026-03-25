
const cityInput = document.getElementById("cityNameInput");
const searchBtn = document.querySelector("button");

const cityName = document.getElementById("cityName");
const tempValue = document.getElementById("tempvalue");
const weatherDesk = document.getElementById("weatherDesk");
const humidityValue = document.getElementById("humidity");
const windValue = document.getElementById("wind");

const weatherIcon = document.querySelector(".icon img");

const apiKey = "30076d2a681efb39d7f47e63669c3f20";

async function getWeather(city){

    try{

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        if(!response.ok){
            cityName.textContent = "City Not Found ❌";
            tempValue.textContent = "--";
            weatherDesk.textContent = "--";
            humidityValue.textContent = "--";
            windValue.textContent = "--";
            return;
        }

        const data = await response.json();

        cityName.textContent = `${data.name}, ${data.sys.country}`;
        tempValue.textContent = Math.round(data.main.temp);
        weatherDesk.textContent = data.weather[0].description;
        humidityValue.textContent = data.main.humidity;
        windValue.textContent = data.wind.speed;

        const iconCode = data.weather[0].icon;

        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    }
    catch(error){
        console.log("Error:", error);
    }

}

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
        cityInput.value = "";
    }

});