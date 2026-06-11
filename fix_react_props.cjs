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

    // Remove <style> tags
    const styleTagRegex = /<style>[\s\S]*?<\/style>/g;
    if (styleTagRegex.test(content)) {
        content = content.replace(styleTagRegex, '');
        changed = true;
    }

    // Replace style="string" with style={{}}
    const styleAttrRegex = /style="[^"]*"/g;
    if (styleAttrRegex.test(content)) {
        content = content.replace(styleAttrRegex, 'style={{}}');
        changed = true;
    }

    // Replace common SVG attributes
    const attrReplacements = {
        'stroke-dasharray': 'strokeDasharray',
        'stroke-width': 'strokeWidth',
        'vector-effect': 'vectorEffect',
        'fill-rule': 'fillRule',
        'clip-rule': 'clipRule',
        'stroke-linecap': 'strokeLinecap',
        'stroke-linejoin': 'strokeLinejoin',
        'preserveaspectratio': 'preserveAspectRatio',
        'viewbox': 'viewBox',
        'charset': 'charSet',
        'class=': 'className='
    };

    for (const [key, value] of Object.entries(attrReplacements)) {
        if (content.includes(key)) {
            content = content.split(key).join(value);
            changed = true;
        }
    }

    if (changed) {
        fs.writeFileSync(file, content, 'utf8');
        changedCount++;
    }
});

console.log(`Fixed props in ${changedCount} files.`);
