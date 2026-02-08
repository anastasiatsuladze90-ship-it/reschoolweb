
const weatherData = {
  თბილისი: { temperature: 27, condition: "მზიანი" },
  გურია: { temperature: 16, condition: "წვიმიანი" },
  ქუთაისი: { temperature: 21, condition: "ნაწილობრივ ღრუბლიანი" },
  წყალტუბო: { temperature: 24, condition: "მზიანი" }
};
function getWeather(city) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // api call
      const data = weatherData[city];
      if (data) {
        resolve(data);
      } else {
        reject("ამ ქალაქისთვის მონაცემები ვერ მოიძებნა.");
      }
    }, 2000);
  });
}
function showWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("result");
  resultDiv.textContent = "იტვირთება...";
  getWeather(city)
    .then(data => {
      resultDiv.textContent = `${city}-ში ამინდი:\nტემპერატურა: ${data.temperature}°C\nმდგომარეობა: ${data.condition}`;
    })
    .catch(error => {
      resultDiv.textContent = error;
    });
}