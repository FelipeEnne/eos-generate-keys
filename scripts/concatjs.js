let uglify = require("uglify-js");
let fs = require('fs');

let result = uglify.minify([
  fs.readFileSync('./src/js/lib.js', "utf8"),
  fs.readFileSync('./src/js/ecc.js', "utf8"),
  fs.readFileSync('./src/js/index.js', "utf8"),
]);

if (result.error) {
  throw result.error;
}

fs.writeFileSync('./plugin/index.js', result.code);
console.log("Script generated and saved:", 'plugin/index.js');
