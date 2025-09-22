const apiKey = "e79fb67e829144c66828471ab9d07dd9";
const getWeatherBtn = document.getElementById("getWeatherBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

function animateTemp(temp, element) {
    let current = 0;
    const step = temp > 0 ? 1 : -1;
    const interval = setInterval(() => {
        element.textContent = `${current}°C`;
        if (current === temp) clearInterval(interval);
        current += step;
    }, 50);
}

function displayWeather(data) {
    if (data.cod === 200) {
        const icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        const weatherMain = data.weather[0].main.toLowerCase();

        document.querySelectorAll('.rain-drop, .snowflake').forEach(el => el.remove());

        if (weatherMain.includes("cloud")) {
            document.body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)";
        } else if (weatherMain.includes("rain")) {
            document.body.style.background = "linear-gradient(135deg, #00c6ff, #0072ff)";
            for(let i=0;i<50;i++){
                let drop = document.createElement('div');
                drop.className = 'rain-drop';
                drop.style.left = Math.random()*window.innerWidth+'px';
                drop.style.animationDuration = 0.5 + Math.random() + 's';
                document.body.appendChild(drop);
            }
        } else if (weatherMain.includes("clear")) {
            document.body.style.background = "linear-gradient(135deg, #fceabb, #f8b500)";
        } else if (weatherMain.includes("snow")) {
            document.body.style.background = "linear-gradient(135deg, #83a4d4, #b6fbff)";
            for(let i=0;i<50;i++){
                let snow = document.createElement('div');
                snow.className = 'snowflake';
                snow.style.left = Math.random()*window.innerWidth+'px';
                snow.style.animationDuration = 2 + Math.random()*2 + 's';
                document.body.appendChild(snow);
            }
        } else {
            document.body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
        }

        weatherResult.innerHTML = `
            <button id="backBtn" class="back-btn">❌</button>
            <h2>${data.name}, ${data.sys.country}</h2>
            <img src="${icon}" alt="${data.weather[0].description}">
            <p class="temp">0°C</p>
            <p class="description">${data.weather[0].description}</p>
            <p>Feels like: ${Math.round(data.main.feels_like)}°C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
            <p>🌅 Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
            <p>🌇 Sunset: ${new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
        `;

        const tempElement = document.querySelector('.temp');
        animateTemp(Math.round(data.main.temp), tempElement);

        document.getElementById("backBtn").addEventListener("click", () => {
            weatherResult.innerHTML = "";
            cityInput.value = "";
            document.body.style.background = "linear-gradient(135deg, #74ebd5, #ACB6E5)";
            document.querySelectorAll('.rain-drop, .snowflake').forEach(el => el.remove());
        });
    } else {
        weatherResult.innerHTML = `<p>❌ City not found. Try again!</p>`;
    }
}

function fetchWeatherByCity(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(displayWeather)
        .catch(() => weatherResult.innerHTML = `<p>⚠️ Error fetching weather data</p>`);
}

function fetchWeatherByCoords(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(displayWeather)
        .catch(() => weatherResult.innerHTML = `<p>⚠️ Error fetching weather data</p>`);
}

getWeatherBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Please enter a city name");
        return;
    }
    fetchWeatherByCity(city);
});

window.addEventListener("load", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => fetchWeatherByCoords(position.coords.latitude, position.coords.longitude),
            () => console.log("Geolocation permission denied")
        );
    } else {
        console.log("Geolocation not supported by this browser");
    }
});
