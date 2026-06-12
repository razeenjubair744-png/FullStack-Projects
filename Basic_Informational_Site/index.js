const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8000;

const server = http.createServer((req, res) => {
  let filePath = "";

  if (req.url === "/" || req.url === "/index") {
    filePath = "index.html";
  } else if (req.url === "/about") {
    filePath = "about.html";
  } else if (req.url === "/contact-me") {
    filePath = "contact-me.html";
  } else if (req.url === "/styles.css") {
    filePath = "styles.css";
  } else {
    filePath = "404.html";
  }

  const fullPath = path.join(__dirname, filePath);
  const ext = path.extname(fullPath).toLowerCase();
  const contentType = ext === ".css" ? "text/css" : "text/html";

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      res.end("<h1>500 Internal Server Error</h1>");
    } else {
      const statusCode = filePath === "404.html" ? 404 : 200;
      res.writeHead(statusCode, { "Content-Type": contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port: ${PORT}`);
});
