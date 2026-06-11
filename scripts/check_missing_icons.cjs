const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src/pages');
const muiDir = path.join(__dirname, '../node_modules/@mui/icons-material');

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.jsx'));
let missingIcons = new Set();

files.forEach(file => {
    const filePath = path.join(srcDir, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    
    const importRegex = /import\s+.*?Icon\s+from\s+['"]@mui\/icons-material\/([^'"]+)['"]/g;
    let match;
    while ((match = importRegex.exec(content)) !== null) {
        const iconName = match[1];
        if (!fs.existsSync(path.join(muiDir, iconName + '.js'))) {
            missingIcons.add(iconName);
        }
    }
});

console.log("Missing Icons:", Array.from(missingIcons));
