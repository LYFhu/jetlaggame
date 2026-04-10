import fs from "fs/promises";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontDir = path.join(__dirname, "..", "front");
const port = "3002"

async function load() {
  const text = await fs.readFile(path.join(__dirname, "data.txt"), "utf8");
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

const list = await load();

function getContentType(url) {
  if (url.endsWith(".js")) return "application/javascript";
  if (url.endsWith(".css")) return "text/css";
  if (url.endsWith(".html")) return "text/html";
  return "text/plain";
}

async function serveFile(res, filePath) {
  const content = await fs.readFile(filePath, "utf8");
  res.writeHead(200, {
    "Content-Type": getContentType(filePath),
    "Access-Control-Allow-Origin": "*",
  });
  res.end(content);
}

async function handleRequest(req, res) {
  console.log("a request has been made");
  console.log(req.url);
  console.log(req.method);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  if (req.url === "/" || req.url === "/index.html") {
    await serveFile(res, path.join(frontDir, "index.html"));

  } else if (req.url === "/script.js") {
    await serveFile(res, path.join(frontDir, "script.js"));

  } else if (req.url === "/style.css") {
  await serveFile(res, path.join(frontDir, "style.css"));

  } else if (req.url === "/data") {
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    });
    res.end(JSON.stringify(list));

  } else if (req.url === "/start") {
    console.log('heyy')
    let a = 2*Math.floor(Math.random() * (Math.floor(list.length / 2) + 1));
    let b = 2*Math.floor(Math.random() * (Math.floor(list.length / 2) + 1));
    while (b === a) {
      b = Math.floor(Math.random() * (Math.floor(list.length / 2) + 1));
    }

    res.writeHead(200, {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    });
    let cities = [list[a], list[a + 1], list[b], list[b + 1]];
    res.end(JSON.stringify(cities));

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
}

async function main() {

  try {
    console.log("Data loaded successfully:", list.length, "items");

    const server = http.createServer(handleRequest);
    server.listen(Number(port), () => {
      console.log("Server running at http://localhost:"+port);
    });

  } catch (error) {
    console.error("Error loading data:", error);
    // Start server with default data if file loading fails
    const server = http.createServer(handleRequest);
    server.listen(3001, () => {
      console.log("Server running with default data at http://localhost:"+port);
    });
  }
}

main();
