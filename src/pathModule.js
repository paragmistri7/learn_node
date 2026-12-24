// console.log(__dirname);
// console.log(__filename);

// const path = require("path");

// let pathName = "C:/Users/Parag/Desktop/practice/learn_node/pathModule.js";

// console.log("<<<path", path.basename(pathName, ".js"));
// console.log("<<<path", path.dirname(pathName));
// console.log("<<<path", path.extname(pathName));

// let pathName = path.join("Desktop", "Parag", "test.js");
// console.log("<<<path  ", pathName);

// add path in last Resolve
// console.log("<<<resolve  ", path.resolve("vijay.js", "abc"));

//parse
// console.log(path.parse(pathName));

// REal world example

const path = require("path");
const fs = require("fs");

const filePath = path.join(__dirname, "sample", "example.txt");
fs.mkdirSync(path.dirname(filePath), { recursive: true });
fs.writeFileSync(filePath, "Hi May name is Parag");
const data = fs.readFileSync(filePath, "utf-8");
console.log("<<<", data);
