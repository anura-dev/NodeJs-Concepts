//Modules protect their variables and functions from leaking

// const obj = require("./sum");
//const { calculateSum } = require("./calculate/sum"); //CommonJs modules(cjs) -->Older way
//const { calculateMultiply } = require("./calculate/multiply");
//import { calculateSum, calculateMultiply } from "./sum.js"; //ES modules(ESM / mjs) ---> Newer way

const { calculateSum, calculateMultiply } = require("./calculate");

const util = require("node:util");

const data = require("./data.json");
console.log(data);

var name = "Anura";

var a = 2;
var b = 5;

console.log(name);
calculateSum(a, b);
calculateMultiply(a, b);

//console.log(global);
//console.log(this); //empty object
