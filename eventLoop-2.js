const fs = require("fs");

setImmediate(() => {
  console.log("setImmediate called");
});

setTimeout(() => {
  console.log("setTimeout1 called");
}, 0);

Promise.resolve("Resolved Promise 1").then((res) => console.log(res));

fs.readFile("./file.txt", "utf-8", (err, data) => {
  const a = 100;
  function printA() {
    console.log("Value of a: ", a);
  }
  setImmediate(() => {
    console.log("2nd setImmediate called");
  });
  setTimeout(() => {
    console.log("setTimeout2 called");
  }, 0);
  process.nextTick(() => {
    console.log("2nd process.nextTick called");
  });

  Promise.resolve("Resolved Promise 2").then((res) => console.log(res));
  printA();
  console.log("File data: ", data);
});

process.nextTick(() => {
  console.log("process.nextTick called");
});

console.log("End of the file");

Promise.resolve("Resolved Promise 3").then((res) => console.log(res));

process.nextTick(() => {
  process.nextTick(() => {
    console.log("Inner process.nextTick called");
  });
  console.log("3rd process.nextTick called");
});
