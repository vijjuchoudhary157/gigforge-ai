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
    let changed = false;

    // 1. Remove <script>...</script>
    const scriptRegex = /<script>[\s\S]*?<\/script>/g;
    if (scriptRegex.test(content)) {
        content = content.replace(scriptRegex, '');
        changed = true;
    }

    // 2. Fix missing </div> for <div className="w-full min-h-screen"><>
    // Most files have `</>\n  );` at the end but started with `<div ...><>`
    const divRegex = /<div className="w-full min-h-screen">\s*<>/;
    if (divRegex.test(content)) {
        if (!content.includes('</>\n    </div>\n  );')) {
            content = content.replace(/<\/>\s*\);\s*}/g, '</>\n    </div>\n  );\n}');
            changed = true;
        }
    }

    if (changed) {
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
    }
});

console.log(`Fixed scripts and tags in ${changedCount} files.`);
