const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src/pages');

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.jsx'));

const mappings = {
    'WorkOutline': 'WorkOutlineOutlined',
    'Psychiatry': 'Psychology',
    'Target': 'TrackChanges',
    'CodeBlocks': 'Code',
    'Robot2': 'SmartToy'
};

files.forEach(file => {
    const filePath = path.join(srcDir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    let original = content;

    for (const [bad, good] of Object.entries(mappings)) {
        // Replace imports
        const importRegex = new RegExp(`import\\s+${bad}Icon\\s+from\\s+['"]@mui/icons-material/${bad}['"];?`, 'g');
        content = content.replace(importRegex, `import ${good}Icon from '@mui/icons-material/${good}';`);
        
        // Replace tags
        const tagRegex = new RegExp(`<${bad}Icon`, 'g');
        content = content.replace(tagRegex, `<${good}Icon`);
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Fixed missing icons in ${file}`);
    }
});
