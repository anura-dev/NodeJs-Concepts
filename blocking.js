const crypto = require("node:crypto");

console.log("Hello World");

var a = 1078698;
var b = 20986;

setTimeout(() => {
  console.log("First SetTimeOut called");
}, 0); //it will be called once the main thread call stack will be empty

//Synchronous Function::: WILL BLOCK THE MAIN THREAD--->>>> DON'T USE IT
//pbkdf::: Password Based Key Derivative Function

crypto.pbkdf2Sync("password", "salt", 5000000, 50, "sha512");
console.log("First Key is generated");

setTimeout(() => {
  console.log("Second SetTimeOut called");
}, 3000);

//Asynchronous Function
crypto.pbkdf2("password", "salt", 5000000, 50, "sha512", (err, key) => {
  console.log("Second key is generated");
});

function multiply(x, y) {
  const result = a * b;
  return result;
}

var c = multiply(a, b);

console.log("Multiplication result: ", c);
