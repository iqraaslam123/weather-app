let apikey = `dcaf028eba2b955a648e02219c8b6347`;

function getWeather(){
    let city = document.getElementById("city").value.trim();
    if(!city)
        return alert("Please Enter city Name");
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("result").innerHTML = 
            data.cod !== 200? "❌city not found":
            `<h2>Weather in ${data.name}</h2>
           🌡 Temperature: ${data.main.temp}°C <br>
            💧 Humidity: ${data.main.humidity} % <br>
            ☁ Condition: ${data.weather[0].main}`;
        });
    }
        