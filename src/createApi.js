import http from "http";

let userData = [
  {
    name: "Parag",
    age: 30,
    Gender: "Male",
  },
  {
    name: "Vijay",
    age: 33,
    Gender: "Male",
  },
];
const server = http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(userData));
    res.end();
  })
  .listen(3000);
