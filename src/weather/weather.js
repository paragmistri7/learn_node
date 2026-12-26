import axios from "axios";
import Readline from "readline";

const rl = Readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enater City Name :-", async (city) => {
  console.log("<<<ininin", city);
  let API_KEY = "";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    let res = await axios.get(url);

    console.log("<<< ~ weather.js:17 ~ res : ", res.data);
  } catch (error) {
    console.log("<<< ~ weather.js:18 ~ error : ", error.response?.data);
  }

  rl.close();
});

rl.on("close", () => {
  console.log("<<< ~ weather.js:16 ~ data :  ");
});
