import express from "express";
import path from "path";
const port = 3001;
const app = express();

console.log(import.meta.dirname, "1");
console.log(path.resolve("index.js"), "2");

// It only works if you run node index.js from inside src/express/openHtml/. Running node src/express/openHtml/index.js from learn_node/ looks for learn_node/index.html and fails.
// C:\Users\Parag\Desktop\practice\learn_node\src\express\openHtml 1
// C:\Users\Parag\Desktop\practice\learn_node\index.js 2

app.get("/", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
