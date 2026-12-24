// import { add } from "./first.js";
// import chalk from "chalk";

const add = require("./first.js");
let chalk = require("chalk").default;
console.log("<<<add", add(10, 20));

console.log("<<<chal", chalk.red("kjhkjh"));
