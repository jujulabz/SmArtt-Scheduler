const E = require("./extension/engine.js");
const P = require("./extension/program.js");
const S = require("./portal/students.js");

console.log(E.meetsGrade("B", "C"), E.meetsGrade("D", "C"), E.meetsGrade("W", "C"));