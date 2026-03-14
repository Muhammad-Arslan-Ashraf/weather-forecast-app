const title_value = document.querySelector(".value");
const temp = document.querySelector(".temp");
const humidity = document.querySelector(".Humidity");
const wind = document.querySelector(".wind");
const input = document.querySelector(".input_field");
const btn = document.querySelector(".btn_search");
const iconImg = document.querySelector(".weather_icon");
const weather_temp = document.querySelector(".weather_temp");
const cloudtxt = document.querySelector(".cloudtxt");
// display the day and Date on left side
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const currDate = document.querySelector(".default_day");
const currdate_year = document.querySelector(".default_date");
const day = new Date();
const dayName = days[day.getDay()];
currDate.textContent = dayName;
// date
const month = day.toLocaleDateString("default", { month: "long" });
const date = day.getDate();
const year = day.getFullYear();
currdate_year.textContent = date + " " + month + " " + year;
// TODO: API KEY
const api_Key = "1dbda9937374c09972179b9547566c59";
// GETTING THE WEATHER
const getWeather = async (cityName) => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${api_Key}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    if (data.cod == 404) {
      alert("enter the valid city");
      return;
    }
    //right side data fetch
    title_value.innerText = data.name;
    let temperature = Math.round(data.main.temp) + " °C";
    [temp, weather_temp].forEach((temp) => {
      temp.innerText = temperature;
    });
    humidity.innerText = data.main.humidity + "%";
    wind.innerText = Math.round(data.wind.speed) + " Km/h";
    cloudtxt.innerText = data.weather[0].description;
    // takes the lat and lon for forecast
    const lat = data.coord.lat;
    const lon = data.coord.lon;
    console.log(lat, lon);
    // display img
    displayImg(data);
    forecast(lat, lon);
  } catch (error) {
    console.log(error);
  }
};
btn.addEventListener("click", (e) => {
  e.preventDefault();
  let cityName = input.value.trim();
  getWeather(cityName);
});
// display image
function displayImg(data) {
  const iconCode = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  iconImg.src = iconUrl;
}
getWeather("london");
// for forecast weather
const forecast = async (lat, lon) => {
  try {
    const api_Url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${api_Key}&units=metric`;
    const response = await fetch(api_Url);
    const forData = await response.json();
    console.log(forData);
    const dailyData = forData.list.filter((item) =>
      item.dt_txt.includes("12:00:00")
    );
    // skip the current day go to next
    const foreCastdata = dailyData.slice(1);
    const listContent = document.querySelector(".list_content ul");
    listContent.innerHTML = "";

    foreCastdata.forEach((day) => {
      //   const data = new Date(day.dt_txt).toDateString();
      const date = new Date(day.dt * 1000);
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
      const temp = Math.round(day.main.temp) + "°C";
      const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;
      listContent.innerHTML += `
    <li>
      <img src="${icon}" />
      <span>${dayName}</span>
      <span class="day_temp">${temp}</span>
    </li>
  `;
    });
  } catch (error) {
    console.log(error);
  }
};
