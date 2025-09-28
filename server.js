const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/getMyName") {
    res.end("My name is ChatGPT\n");
  }
  res.statusCode = 200; // HTTP status code 200 means OK
  res.setHeader("Content-Type", "text/plain"); // Set content type to plain text
  res.end("Hello, World! Welcome to my server!\n"); // Respond with "Hello, World!"
});

//listen means the server is listening on port 7777
server.listen(7777, () => {
  console.log("Server running at http://localhost:7777/"); // Log when the server starts
});

//module.exports = server;

//username:: mongo_db_user
//password:: k6JEkvEK64SDp1jN
