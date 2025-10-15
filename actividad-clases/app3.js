const fs = require('fs');

const content = fs.readFileSync('readme.md', 'utf8');

const wordCount = content.includes('Node') ? content.match(/Node/gi).length : 0;

if (wordCount > 0) {
    console.log(`La palabra "Node" se encontro ${wordCount} veces.`);
}

