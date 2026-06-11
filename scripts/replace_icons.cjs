const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../src/pages');

function toPascalCase(str) {
    return str.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join('');
}

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, 'utf-8');
    
    // First, let's remove any existing @mui/icons-material imports to start clean
    content = content.replace(/import\s+.*?\s+from\s+['"]@mui\/icons-material\/.*?['"];?\n/g, '');
    
    const regex = /<span([^>]*)class(?:Name)?=["']([^"']*material-symbols-outlined[^"']*)["']([^>]*)>\s*([a-zA-Z0-9_]+)\s*<\/span>/g;
    
    const iconsUsedMap = new Map();
    
    let newContent = content.replace(regex, (fullMatch, attr1, className, attr2, iconName) => {
        const cleanIconName = iconName.trim();
        let baseName = toPascalCase(cleanIconName);
        
        if (cleanIconName === 'smart_toy') baseName = 'SmartToy';
        if (cleanIconName === 'center_focus_strong') baseName = 'CenterFocusStrong';
        if (cleanIconName === 'auto_awesome' || cleanIconName === 'magic_button') baseName = 'AutoAwesome';
        
        const componentName = baseName + 'Icon';
        iconsUsedMap.set(componentName, baseName);
        
        let newClassName = className.replace(/\bmaterial-symbols-outlined\b/g, '').trim().replace(/\s+/g, ' ');
        
        let attrs = `${attr1} ${attr2}`.replace(/\s+/g, ' ').trim();
        
        let newTag = `<${componentName}`;
        if (newClassName) newTag += ` className="${newClassName}"`;
        if (attrs) newTag += ` ${attrs}`;
        newTag += ` />`;
        
        return newTag;
    });
    
    // If we have already replaced tags in a previous run, we might just have <IconNameIcon> tags without the span.
    // Let's also find all <XIcon> usage to ensure imports exist
    const componentRegex = /<([A-Z][a-zA-Z0-9_]*Icon)\b/g;
    let m;
    while ((m = componentRegex.exec(newContent)) !== null) {
        const cName = m[1];
        if (!iconsUsedMap.has(cName)) {
            // strip 'Icon' from end to get base name
            const baseName = cName.slice(0, -4);
            iconsUsedMap.set(cName, baseName);
        }
    }
    
    if (iconsUsedMap.size > 0) {
        let imports = Array.from(iconsUsedMap.entries()).map(([cName, baseName]) => `import ${cName} from '@mui/icons-material/${baseName}';`).join('\n');
        
        if (newContent.includes("import React")) {
            newContent = newContent.replace(/(import React.*?\n)/, `$1${imports}\n`);
        } else {
            newContent = `${imports}\n${newContent}`;
        }
        
        fs.writeFileSync(filePath, newContent, 'utf-8');
        console.log(`Updated ${file} with ${iconsUsedMap.size} unique icons.`);
    }
});
