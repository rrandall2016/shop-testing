const fs = require('fs');
const path = require('path');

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

function archiveReport(reportRoot, archiveRoot) {
    if (!fs.existsSync(reportRoot)) {
        console.warn(`Report folder not found: ${reportRoot}`);
        return;
    }

    if (!fs.existsSync(archiveRoot)) {
        fs.mkdirSync(archiveRoot, { recursive: true });
    }

    const timestamp = formatTimestamp(new Date());
    const targetDir = path.join(archiveRoot, timestamp);
    copyDir(reportRoot, targetDir);
    console.log(`Archived ${reportRoot} to ${targetDir}`);
}

class ArchiveReporter {
    constructor(options = {}) {
        const reportDir = options.reportDir || 'playwright-report';
        const archiveDir = options.archiveDir || 'reports';
        this.reportRoot = path.resolve(process.cwd(), reportDir);
        this.archiveRoot = path.resolve(process.cwd(), archiveDir);
    }

    async onEnd() {
        archiveReport(this.reportRoot, this.archiveRoot);
    }
}

if (require.main === module) {
    const reportRoot = path.resolve(process.cwd(), 'playwright-report');
    const archiveRoot = path.resolve(process.cwd(), 'reports');
    archiveReport(reportRoot, archiveRoot);
} else {
    module.exports = ArchiveReporter;
}