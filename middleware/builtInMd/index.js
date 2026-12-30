import express from "express";
import path from "path";
const app = express();

// HTML Form से आने वाले URL-encoded Data को Read करने के लिए।
app.use(express.urlencoded({ extended: true }));

//Client से आने वाले JSON Data को Read करने के लिए।
// ref :-  C:\Users\Parag\Desktop\practice\learn_node\src\api\getpost.js
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(
    path.join(import.meta.dirname, "..", "..", "public", "built.html"),
  );
});

app.post("/submit", (req, res) => {
  console.log("<<<e", req.body);
  res.send(`<h1> Hello ${req.body.username}, you are registered  </h1>`);
});

app.listen(3001, () => console.log("<<<< serever built md  "));
