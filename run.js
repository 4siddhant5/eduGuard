const { spawn } = require("child_process");
const path = require("path");

function runCommand(command, args, cwd, name) {
    const process = spawn(command, args, {
        cwd,
        shell: true,
        stdio: "inherit"
    });

    process.on("close", (code) => {
        console.log(`${name} exited with code ${code}`);
    });
}

// Paths
const backendPath = path.join(__dirname, "backend");
const frontendPath = path.join(__dirname, "frontend");

// Run backend
runCommand("npm", ["start"], backendPath, "Backend");

// Run frontend
runCommand("npm", ["start"], frontendPath, "Frontend");