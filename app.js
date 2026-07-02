function checkweather() {

    let city = document.getElementById("cityname").value;
    if (city == "") {
        alert("Please enter your city.");
        return;
    }
    let Apikey = "39126127e0504e8b8fe172812263006";
    let url = "https://api.weatherapi.com/v1/current.json?key=" + Apikey + "&q=" + city;

    fetch(url)
    .then(function (response) {
        return response.json();
    })

    .then(function (information) {
       if (information.error) {
            alert("City not found.");
            return;
        }
        document.getElementById("showCity").innerHTML = information.location.name;
        document.getElementById("showCountry").innerHTML = information.location.country;
        document.getElementById("showTemp").innerHTML = information.current.temp_c + " °C";
        document.getElementById("showStatus").innerHTML = information.current.condition.text;
      
        document.getElementById("result").classList.remove("hidden");

    })
}