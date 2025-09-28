console.log("Before calculation");

function calculateSum(a, b) {
  const sum = a + b;
  console.log(sum);
}

// export function calculateMultiply(a, b) {
//   const multiply = a * b;
//   console.log(multiply);
// }

console.log("After calculation");

//CommonJS modules-->>> by default used by NodeJS---->>>> Older way  ---->>>>Synchronous ---> run in non-strict mode
//ES modules(ESM / mjs)-->>> by default used by React/Angular -->>> Newer way--->>>> Asynchronous --->> run in strict mode

//console.log(module.exports); //is an empty object
//module.exports.calculateSum = calculateSum;
//module.exports.calculateMultiply = calculateMultiply;

module.exports = {
  calculateSum,
};
