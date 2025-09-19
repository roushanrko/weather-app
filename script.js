const apikey="034728649fe33303d97975f284111df0";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apikey}`);

    if(response.status == 404){
        document.querySelector(".error").style.display="block";
        document.querySelector(".weather").style.display="none";
    }
    else{

    
    var data=await response.json();
    
    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +"°c";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+"km/h";


    if(data.weather[0].main == "Clouds"){
        weatherIcon.src="https://cdn-icons-png.flaticon.com/128/414/414927.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src="https://cdn-icons-png.flaticon.com/128/11742/11742559.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src="https://cdn-icons-png.flaticon.com/128/8841/8841317.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src="https://cdn-icons-png.flaticon.com/128/9342/9342323.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src="https://cdn-icons-png.flaticon.com/128/3313/3313998.png";
    }
    document.querySelector(".weather").style.display="block";
    document.querySelector(".error").style.display="none";
    
}
}






searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})
