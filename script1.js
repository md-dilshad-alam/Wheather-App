const apikey = "b4bb4dacbee545c7e193db070ada30ad";

const searchBox = document.querySelector('#city-name');
const searchBtn = document.querySelector('#search-btn');



async function getWeather(city) {
const urlapi =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

  const response = await fetch(urlapi);

  const respone = await fetch(urlapi);
  var data = await respone.json();

  

  if (data.cod === "404") {
    alert("City not found");
    return;
  }

  document.querySelector('#city').innerHTML = data.name;
  document.querySelector('#temperature').innerHTML = Math.round(data.main.temp);
  document.querySelector('#wind').innerHTML = data.wind.speed;
  document.querySelector('#humidity').innerHTML = data.main.humidity;

}

searchBtn.addEventListener('click', () => {
  const city = searchBox.value.trim();
  getWeather(city);
});

