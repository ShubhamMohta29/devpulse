const fs = require('fs');
const path = require('path');

const directory = './src';

const replacements = {
  '--neon-cyan': '--color-accent',
  '--neon-purple': '--color-accent',
  '--neon-pink': '--color-accent',
  '--accent-blue': '--color-accent',
  '--text-main': '--color-text',
  '--text-muted': '--color-muted',
  '--text-dim': '--color-muted',
  'rgba(0, 240, 255, 0.1)': 'rgba(37, 99, 235, 0.1)',
  'rgba(176, 38, 255, 0.1)': 'rgba(37, 99, 235, 0.1)',
  'rgba(58, 134, 255, 0.1)': 'rgba(37, 99, 235, 0.1)',
  "'linear-gradient(90deg, #FF6D00, var(--status-warn))'": "'var(--status-warn)'",
  "boxShadow: data.is_on_track ? '' : '0 0 15px rgba(255, 196, 0, 0.5)'": ""
};

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let changed = false;
      for (const [search, replace] of Object.entries(replacements)) {
        if (content.includes(search)) {
          content = content.split(search).join(replace);
          changed = true;
        }
      }
      if (changed) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory(directory);
console.log('Done');
