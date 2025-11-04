

let cityInput = document.getElementById("city-input");
let wheatherBtn = document.getElementById("get-weather-btn");
let tempHeading = document.getElementById("temp-heading");
let tempContainer = document.getElementById("temp-container");
let loadingContainer = document.getElementById("loading-container");

let wheatherFunction = () => {
    loadingContainer.classList.remove("loader-1-container");
  let cityName = cityInput.value;   
    
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=3f6d0fdd05577c55131f748acdf54f24&units=metric`;
    let options = {
        method: 'GET',
    }
    fetch(apiUrl, options)
    .then(function(response){
        return response.json();
    })
    .then(function(jsonData){
        const {main} = jsonData;
        const {temp} = main;
       loadingContainer.classList.add("loader-1-container");
        tempContainer.classList.remove("temp-1-container");
        tempHeading.innerText = `Temperature in ${cityName} is ${temp} °C`;
        
        
    })
    
}

wheatherBtn.addEventListener("click", wheatherFunction);


