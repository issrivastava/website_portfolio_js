const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {
    let filePath = "";

    if (req.url === "/") {
        filePath = path.join(__dirname, "index.html");
        res.writeHead(200, { "Content-Type": "text/html" });
    } 
    else if (req.url === "/style.css") {
        filePath = path.join(__dirname, "style.css");
        res.writeHead(200, { "Content-Type": "text/css" });
    }
    else if (req.url.startsWith("/images/")) {
        filePath = path.join(__dirname, req.url);
        res.writeHead(200, { "Content-Type": "image/jpeg" });
    } 
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        return res.end("404 - Page Not Found");
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500);
            res.end("Server Error");
        } else {
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
