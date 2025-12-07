const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');
const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

async function checkWeather(city){
    const api_key = "0a6d4e8f7dc8db565441253fbd738794";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    
    const weather_data = await fetch(`${url}`).then(response => response.json());

    if (weather_data.cod === "404") {
    // show error
    location_not_found.style.display = "flex";

    // hide weather info
    weather_body.style.display = "none";

    return;
} else {
    // hide error
    location_not_found.style.display = "none";

    // show weather info
    weather_body.style.display = "flex";
}

    temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
    description.innerHTML = `${weather_data.weather[0].description}`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;
    wind_speed.innerHTML = `${weather_data.wind.speed}Km/H`;

    switch(weather_data.weather[0].main){
        case 'Clouds':
        case 'Overcast':
        case 'Partly Cloudy':
            weather_img.src = "/Assets/cloud.png";
            break;
        case 'Clear':
        case 'Sunny':
            weather_img.src = "/Assets/clear.png";
            break;
        case 'Rain':
        case 'Drizzle':
        case 'Thunderstorm':
            weather_img.src = "/Assets/rain.png";
            break;
        case 'Mist':
        case 'Haze':
        case 'Fog':
            weather_img.src = "/Assets/mist.png";
            break;
        case 'Snow':
        case 'Sleet':
            weather_img.src = "/Assets/snow.png";
            break;
    }
}

// Search button click
searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
});

// Press Enter to search
inputBox.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        checkWeather(inputBox.value);
    }
});

const themeToggle = document.getElementById("themeToggle");

// Toggle Change Event
themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    document.body.classList.add("dark");   // TOGGLE ON = DARK
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark"); // TOGGLE OFF = LIGHT
    localStorage.setItem("theme", "light");
  }
});

// Load Theme on Page Refresh
// window.addEventListener("load", () => {
//   const savedTheme = localStorage.getItem("theme");

//   if (savedTheme === "dark") {
//     document.body.classList.add("dark");
//     themeToggle.checked = true;
//   } else {
//     themeToggle.checked = false;
//   }
// });