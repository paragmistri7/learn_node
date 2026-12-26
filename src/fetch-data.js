import https from "https";

const req = https.get("https://jsonplaceholder.typicode.com/posts/1", (res) => {
  let body = "";
  res.on("data", (chunk) => {
    body += chunk;
  });

  res
    .on("end", () => {
      try {
        let data = JSON.parse(body);
        console.log("<<<data", data);
      } catch (err) {
        console.log("<<< ~ fetch-data.js:15 ~ err : ", err);
      }
    })
    .on("error", (err) => {
      console.log("<<< ~ fetch-data.js:18 ~ err : ", err);
    });
});

req.on("error", (err) => {
  console.error("<<< Request error:", err);
});

// import fetch from "node-fetch";

// const fetchData = async () => {
//   try {
//     let api = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//     let data = await api.json();

//     console.log("<<< ~ fetch-data.js:34 ~ fetchData ~ data : ", data);
//   } catch (error) {
//     console.log("<<< ~ fetch-data.js:35 ~ fetchData ~ error : ", error);
//   }
// };

// fetchData();

// import axios from "axios";

// const fetchData = async () => {
//   try {
//     let api = await axios.get("https://jsonplaceholder.typicode.com/posts/1");

//     console.log("<<< ~ fetch-data.js:48 ~ fetchData ~ api : ", api.data, api);
//   } catch (error) {
//     console.log("<<< ~ fetch-data.js:56 ~ fetchData ~ error : ", error);
//   }
// };

// fetchData();
