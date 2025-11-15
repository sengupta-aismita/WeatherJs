document.addEventListener('DOMContentLoaded', ()=>{
    const cityInput = document.getElementById("city-input");
    const getWeatherBtn = document.getElementById("get-weather-btn");
    const weatherInfo = document.getElementById("weather-info");
    const cityNameDisplay = document.getElementById("city-name");
    const temperatureDisplay = document.getElementById("temperature");
    const descriptionDisplay = document.getElementById("description")
    const errorMsg = document.getElementById("error-message");


    const API_KEY = "d4c67e4087b90b5f05f5517299ab334c";

    getWeatherBtn.addEventListener("click", async ()=>{
        const city = cityInput.value.trim();
        if(!city) return;
        
        //it may throw an error
        //server is always in another continent

        try{
          const weatherData = await fetchWeatherData(city);
          displayWeatherdata(weatherData);

        }catch(err){
            showError();
        }
        


    })

    async function fetchWeatherData(city){

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
        
        const response = await fetch(url);
        console.log(typeof response);
        console.log(response);

        if(!response.ok){
            throw new Error("City not found!");
        }
        const data = await response.json();
        return data;

        
        
    }

    function displayWeatherdata(data){
        console.log(data);
          const {name, main, weather} = data
          cityNameDisplay.textContent = name
          temperatureDisplay.textContent = `Temperature: ${main.temp}`;
          descriptionDisplay.textContent= `Weather: ${weather[0].description}`

          weatherInfo.classList.remove("hidden");
          errorMsg.classList.add("hidden");
          
    }

    function showError(){
        weatherInfo.classList.remove('hidden');
        errorMsg.classList.remove('hidden');
    }
})