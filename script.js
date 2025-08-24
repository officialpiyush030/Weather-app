let input=document.getElementById("input");
let tem=document.getElementById("tem");
let hper=document.getElementById("per");
let speed=document.getElementById("speed");
let cityy=document.querySelector("#city");
let sbutt=document.getElementById("sbutt");
let cimage=document.querySelector(".cimage");

const apikey="45ef697bbcd555939df6b7b0989020cb";
const url="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function weather(city){
    // hide old data and error first
    input.value="";
    document.querySelector(".daata").style.display="none";
    document.querySelector(".error").style.display="none";

    let response = await fetch(url+city+`&appid=${apikey}`);
    
    if(response.status == 404){
        // show error only if city not found
        document.querySelector(".error").style.display="block";
    } else {
        let data = await response.json();
        console.log(data);

        cityy.innerHTML = data.name;
        tem.innerHTML = data.main.temp + "°c";
        hper.innerHTML = data.main.humidity + "%";
        speed.innerHTML = data.wind.speed + " km/h";

        if(data.weather[0].main=="Clouds"){
            cimage.src="cloudd.webp";
        }else if(data.weather[0].main=="Clear"){
            cimage.src="clear.webp";
        }else if(data.weather[0].main=="Rain"){
            cimage.src="rainy.webp";
        }else if(data.weather[0].main=="Drizzle"){
            cimage.src="drizzle.webp";
        }else if(data.weather[0].main=="Mist"){
            cimage.src="mist.webp";
        }

        // finally show data
        document.querySelector(".daata").style.display="block";
    }
}

sbutt.addEventListener("click", function(){
    if(input.value==""){
        alert("Please Enter your city name first!");
    }else{
        weather(input.value);
    } 
});

input.addEventListener("keydown",function(e){
    if(e.key=="Enter"){
        weather(input.value);
    }
});
