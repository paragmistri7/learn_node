import http from "http";

// let server = http.createServer((req, res) => {
//   console.log("<<< ~ httpModule.js:5 ~ req , res : ", req, res);
//   res.writeHead(200, { "content-type": "text/html" });
//   res.write("\nServer Start \nmy name is parag");
//   res.end("\nserver end");
// });

let server = http.createServer((req, res) => {
  console.log("<<<", req.url);

  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h1>Home Page</h1>");
    res.write("<p>Welcome Parag</p>");
    res.end("<p>Footer</p>");
  } else if (req.url === "/about") {
    res.writeHead(200, { "content-type": "text/plain" });
    res.write("<h1> This is a About Page </h1>");
    res.end();
  } else if (req.url === "/jsonData") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ Name: "Parag", age: 30, city: "Ahmedabad" }));
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end(
      '<h1 style="color: red ; margin: 40px; text-align : center; ">404 Not Found</h1>',
    );
  }
});

server.listen(3000, () => {
  console.log("<<<server listen start : ");
});
