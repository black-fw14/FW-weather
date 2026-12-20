let search = document.getElementById("search");
let Button = document.querySelector(".search button");
/************************************************************************************************** */
window.onload = ()=>{
    document.querySelector(".on-load").style.setProperty("display", "none", "important");
    search.focus();
}
/************************************************************************************************** */
const apikey = "45925a1c7e015aef6a9ece5ddc6bec8d";
const apireq = "https://api.openweathermap.org/data/2.5/weather?units=metric&lang=en";
let Temp;
let Min_Temp;
let Max_Temp;
let Country ;
let Humidity ;
let Wind ;
let Weather ;
/************************************************************************************************** */
function WeatherIcon(Weather) {
    let Icon = document.querySelector(".weather-icon i");
    Icon.className = "fa-solid weather-state";
    switch (Weather) {
        case "Thunderstorm":
            Icon.classList.add("fa-bolt");
            Icon.style.color = "#917319";
            break;
            
            case "Drizzle":
            Icon.classList.add("fa-cloud-rain");
            Icon.style.color = "blue";
            break;
            
            case "Rain":
            Icon.classList.add("fa-cloud-showers-heavy");
            Icon.style.color = "blue";
            break;
            
            case "Snow":
            Icon.classList.add("fa-snowflake");
            Icon.style.color = "lightblue";
            break;
            
            case "Clear":
            Icon.classList.add("fa-sun");
            Icon.style.color = "yellow";
            break;
            
            case "Clouds":
            Icon.classList.add("fa-cloud");
            Icon.style.color = "gray";
            break;
            
            default:
            Icon.classList.add("fa-cloud");
            break;
            
    }
}
/************************************************************************************************** */
Button.onclick = ()=> {
    document.querySelector(".on-API").style.setProperty("display", "flex", "important");
    let onAPI = document.querySelectorAll(".on-API li");
    onAPI.forEach((li)=>{
        li.style.setProperty("display", "inline-block", "important");
    })
    let Mycity = search.value.toLowerCase().trim();
    Country = Mycity[0].toUpperCase() + Mycity.slice(1);
    let MyRequest = new XMLHttpRequest();
    MyRequest.open("GET", `${apireq}&appid=${apikey}&q=${Mycity}`);
    MyRequest.send();
    let MyData;
    MyRequest.onreadystatechange=  () => {
        if (MyRequest.readyState == 4 && MyRequest.status == 404) {
            document.querySelector(".on-API").style.setProperty("display", "none", "important");
            let onAPI = document.querySelectorAll(".on-API li");
            onAPI.forEach((li)=>{
                li.style.setProperty("display", "none", "important");
            })
            document.querySelector(".city").innerHTML = "City Not Found";
            document.querySelector(".Min-Tem").innerHTML = "--°C";
            document.querySelector(".Max-Tem").innerHTML = "--°C";
            document.querySelector(".temp").innerHTML = "--" + "°C";
            document.querySelector(".humidity").innerHTML = "X " + "%";
            document.querySelector(".wind").innerHTML = "X " + "km/h";
            document.querySelector(".weather-icon i").className = "fa-solid fa-exclamation weather-state";
            document.querySelector(".weather-icon i").style.color = "red";
        }
        if (MyRequest.readyState == 4 && MyRequest.status == 200) {
            search.value = "";
            document.querySelector(".on-API").style.setProperty("display", "none", "important");
            let onAPI = document.querySelectorAll(".on-API li");
            onAPI.forEach((li)=>{
                li.style.setProperty("display", "none", "important");
            })
            MyData = JSON.parse(MyRequest.responseText);
            Temp = Math.round(MyData.main.temp);
            Min_Temp = MyData.main.temp_min;
            Max_Temp = MyData.main.temp_max;
            Humidity = Math.round(MyData.main.humidity);
            Wind = MyData.wind.speed;
            Weather = MyData.weather[0].main;
            document.querySelector(".Min-Tem").innerHTML = Min_Temp + "°C";
            document.querySelector(".Max-Tem").innerHTML = Max_Temp + "°C";
            document.querySelector(".temp").innerHTML = Temp + "°C";
            document.querySelector(".city").innerHTML = Country + " || " + MyData.sys.country;
            document.querySelector(".humidity").innerHTML = Humidity + "%";
            document.querySelector(".wind").innerHTML = Wind +"KM";
            WeatherIcon(Weather);
        }
    }
}
