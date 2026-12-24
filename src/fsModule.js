const fs = require("fs");

// Async
fs.readFile("./text.txt", "utf-8", (err, data) => {
  console.log("Inside callback:", err, data);
});

// Sync
// let error = "";
// try {
//   error = "";
//   const data = fs.readFileSync("./te1xt.txt", "utf-8");
//   console.log(data);
// } catch (err) {
//   if (err.code === "ENOENT") {
//     console.log("File not found!");
//     error = "2. File not found!";
//   } else if (err.code === "EACCES") {
//     console.log("Permission denied!");
//   } else {
//     console.log("Something went wrong:", err.message);
//   }
// }
// console.log("<<< ~ fsModule.js:11 ~ error : ", error);

//Create a file
// fs.writeFile("text2.txt", "my name is vijay", (err) => {
//   if (err) {
//     console.log("<<< ~ file not created", err);
//   } else {
//     console.log("<<< ~ file created", err);
//   }
// });

//Apend File
// fs.appendFile("text2.txt", "\nmy name is vija3y");

//rename file
// fs.rename("./4ext3.txt", "text3.txt", (err) => {});

// delete file
// fs.unlink("text2", (err) => {
//   if (err.code === "ENOENT") {
//     console.log("File not found!");
//   } else if (err.code === "EACCES") {
//     console.log("Permission denied!");
//   } else {
//     console.log("Something went wrong:", err.message);
//   }
// });
