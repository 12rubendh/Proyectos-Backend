const fs = require('fs');

const data = fs.readFileSync('readme.md', 'utf8');

console.log(data);

const newData = data.replace(/papu/gi, "windows, linux, macOS");

console.log(newData);

fs.writeFileSync('NewDocument.md', newData);
