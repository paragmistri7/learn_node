const fs = require("fs");
fs.writeFileSync("hello.txt", "Hello , whats up", "utf8");

const data = fs.readFileSync("hello.txt", "utf8");
console.log("<<< ~ fsSync.js:6 ~ data : ", data);

fs.appendFileSync("hello.txt", "\nmay name is parag");

fs.unlinkSync();

fs.existsSync("hello.txt");
