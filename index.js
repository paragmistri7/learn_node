import axios from "axios";
// const axios = require("axios");

let url = "https://jsonplaceholder.typicode.com/users";
axios
  .get(url)
  .then((res) => {
    console.log(res.data);
  })
  .catch((err) => {
    console.log(err);
  });
