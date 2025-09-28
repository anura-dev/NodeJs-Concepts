const fs = require("fs");

fs.readFile("./file.txt", "utf-8", (err, data) => {
  const a = 100;
  function printA() {
    console.log("Value of a: ", a);
  }
  setImmediate(() => {
    console.log("2nd setImmediate inside called");
  });
  setTimeout(() => {
    console.log("setTimeout inside after 3 sec called");
  }, 3000);
  process.nextTick(() => {
    console.log("2nd process.nextTick called");
  });

  Promise.resolve("Resolved Promise 2").then((res) => console.log(res));

  setTimeout(() => {
    console.log("setTimeout inside called immediately");
  }, 0);
  printA();
  console.log("File data: ", data);
});

setTimeout(() => {
  console.log("setTimeout outside after 3 sec called");
}, 3000);

setImmediate(() => {
  console.log("setImmediate outside called");
});

setTimeout(() => {
  console.log("setTimeout outside called immediately");
}, 0);
