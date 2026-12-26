import https from "https";
import fs from "fs";

const options = {
  key: fs.readFileSync("key.pem"),
  cert: fs.readFileSync("cert.pem"),
};

const server = https.createServer(options, (req, res) => {
  console.log("<<<", req.method, req.url);

  if (req.url === "/contact") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "Contact Page" }));
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>404 Not Found</h1>");
  }
});

server.listen(3000, () => console.log("<<< server start"));
