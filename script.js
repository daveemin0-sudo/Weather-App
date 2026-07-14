const apiKey = "a7f027cdf47543ebee904cab00ad62c5"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherDisplay = document.getElementById("weather-display");
const errorTxt = document.getElementById("error-txt");

async function checkWeather(city) {
    if (!city.trim()) return;

    try { 
        const response = await fetch(apiUrl + encodeURIComponent(city) + `&appid=${apiKey}`);
        
        if (response.status === 404) {
            errorTxt.style.display = "block";
            weatherDisplay.style.display = "none";
            return;
        }

        const data = await response.json(); 

        // Render components
        document.getElementById("city-txt").innerText = data.name;
        document.getElementById("temp-txt").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("humidity-txt").innerText = data.main.humidity + "%";
        document.getElementById("wind-txt").innerText = data.wind.speed + " km/h";
        document.getElementById("desc-txt").innerText = data.weather[0].description;
        
        const iconCode = data.weather[0].icon;
        document.getElementById("weather-img").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        errorTxt.style.display = "none";
        weatherDisplay.style.display = "block";

        // Save to Local Storage upon a successful API response
        localStorage.setItem("lastSearchedCity", data.name);

    } catch (error) {    
        console.error("Error fetching weather data:", error);
        errorTxt.innerText = "Network error. Please try again.";
        errorTxt.style.display = "block";
    }
} 

// Search Handlers
searchBtn.addEventListener("click", () => checkWeather(cityInput.value));  
cityInput.addEventListener("keydown", (e) => { 
    if (e.key === "Enter") checkWeather(cityInput.value);  
});

// Local Storage Strategy: Load previous session data on start
window.addEventListener("DOMContentLoaded", () => {
    const savedCity = localStorage.getItem("lastSearchedCity");
    if (savedCity) {
        checkWeather(savedCity);
    } else {
        // Optional: Fallback default city if no local storage exists yet
        checkWeather("New York"); 
    }
});