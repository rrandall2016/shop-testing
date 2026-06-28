const fs = require('fs');
const path = require('path');

const reportRoot = path.resolve(__dirname, '..', 'playwright-report');
const archiveRoot = path.resolve(__dirname, '..', 'reports');

function formatTimestamp(date) {
    const pad = (n) => String(n).padStart(2, '0');
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
}

function copyDir(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else if (entry.isFile()) {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

function main() {
    if (!fs.existsSync(reportRoot)) {
        console.error(`Report folder not found: ${reportRoot}`);
        process.exit(1);
    }

    if (!fs.existsSync(archiveRoot)) {
        fs.mkdirSync(archiveRoot, { recursive: true });
    }

    const timestamp = formatTimestamp(new Date());
    const targetDir = path.join(archiveRoot, timestamp);
    copyDir(reportRoot, targetDir);
    console.log(`Archived ${reportRoot} to ${targetDir}`);
}

main();