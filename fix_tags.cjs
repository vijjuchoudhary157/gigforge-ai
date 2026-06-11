const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else { 
            if (file.endsWith('.jsx') || file.endsWith('.js')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(path.join(__dirname, 'src'));

let changedCount = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    const regex = /\/>\s*<\/[a-zA-Z0-9]+>/g;
    if (regex.test(content)) {
        content = content.replace(regex, '/>');
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
    }
});

console.log(`Replaced malformed tags in ${changedCount} files.`);
