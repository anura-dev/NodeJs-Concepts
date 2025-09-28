const fs = require("fs");

const a = 100;
console.log("Start of the file");
setImmediate(() => {
  console.log("setImmediate called");
});

setTimeout(() => {
  console.log("setTimeout called");
}, 0);

fs.readFile("./file.txt", "utf-8", (err, data) => {
  console.log("File data: ", data);
});

Promise.resolve("Resolved Promise 1").then((res) => console.log(res));

process.nextTick(() => {
  console.log("process.nextTick called");
});

Promise.resolve("Resolved Promise 2").then((res) => console.log(res));

fs.readFile("./file.txt", "utf-8", (err, data) => {
  console.log("File data 2: ", data);
});

function printA() {
  console.log("Value of a: ", a);
}

printA();
console.log("End of the file");
