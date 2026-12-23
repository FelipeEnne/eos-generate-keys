let minify = require('html-minifier').minify;
let fs = require('fs');

// plugin/index.html fica na mesma pasta que o script gerado
let html = fs.readFileSync('./generate-key.html', "utf8")
  .replace('src="plugin/index.js"', 'src="index.js"');

let result = minify(html, {
  removeAttributeQuotes: true,
  removeComments: true,
  collapseWhitespace: true,
});

fs.writeFileSync('./plugin/index.html', result);
console.log("HTML generated and saved:", 'plugin/index.html');
