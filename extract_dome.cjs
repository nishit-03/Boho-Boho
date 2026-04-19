const fs = require('fs');

const path = 'C:\\Users\\nishit\\.gemini\\antigravity\\brain\\20f43303-9b22-4d3f-a519-d9684d0b1fa4\\.system_generated\\steps\\314\\content.md';
const content = fs.readFileSync(path, 'utf8');

// The file has a header like:
// Source: https...
// 
// ---
// 
// import ...

const parts = content.split('---');
if(parts.length >= 2) {
    const componentCode = parts.slice(1).join('---').trim();
    fs.writeFileSync('c:\\project\\boho_boho\\src\\components\\DomeGallery.jsx', componentCode);
    console.log("Successfully extracted DomeGallery.jsx");
} else {
    console.log("Failed to parse the file");
}
