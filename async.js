const https = require("https");
const fs = require("fs");

console.log("Hello World");

var a = 1078698;
var b = 20986;

https.get("https://dummyjson.com/products/1", (res) => {
  console.log("Fetched Data Successfully");
});

setTimeout(() => {
  console.log("setTimeout called after 3 secs");
}, 3000);
fs.readFile("./file.txt", "utf8", (err, data) => {
  console.log("data: ", data);
});

function multiply(x, y) {
  const result = a * b;
  return result;
}

var c = multiply(a, b);

console.log("Multiplication result: ", c);
