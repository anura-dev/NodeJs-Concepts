const { calculateSum } = require("./sum"); //CommonJs modules(cjs) -->Older way
const { calculateMultiply } = require("./multiply");

module.exports = {
  calculateSum,
  calculateMultiply,
};
