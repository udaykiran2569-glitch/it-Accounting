const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // Replace fontWeight: 800 with fontWeight: 600
    content = content.replace(/fontWeight:\s*800/g, 'fontWeight: 600');
    // Replace fontWeight: 700 with fontWeight: 600
    content = content.replace(/fontWeight:\s*700/g, 'fontWeight: 600');

    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            walkDir(filePath);
        } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
            replaceInFile(filePath);
        }
    });
}

// Start from src directory
walkDir('./src');
console.log('Font-weight replacement complete!');
