const { spawn } = require("child_process");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const mode = process.argv[2] === "start" ? "start" : "dev";

const services = [
  {
    name: "BACKEND",
    color: "\x1b[36m", // Cyan
    cwd: path.join(rootDir, "backend"),
    command: mode === "start" ? "npm start" : "npm run dev",
  },
  {
    name: "FRONTEND",
    color: "\x1b[35m", // Magenta
    cwd: path.join(rootDir, "frontend"),
    command: mode === "start" ? "npm run preview" : "npm run dev",
  },
];

const reset = "\x1b[0m";
const children = [];
let shuttingDown = false;

function prefixStream(stream, label, color, target) {
  let buffer = "";
  stream.on("data", (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      target.write(`${color}[${label}]${reset} ${line}\n`);
    }
  });
  stream.on("end", () => {
    if (buffer.length > 0) {
      target.write(`${color}[${label}]${reset} ${buffer}\n`);
    }
  });
}

function killProcessTree(child) {
  if (!child || child.exitCode !== null || !child.pid) return;
  if (process.platform === "win32") {
    spawn(`taskkill /pid ${child.pid} /T /F`, {
      shell: true,
      stdio: "ignore",
    });
  } else {
    try {
      process.kill(-child.pid, "SIGTERM");
    } catch {
      child.kill("SIGTERM");
    }
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    killProcessTree(child);
  }
  setTimeout(() => process.exit(exitCode), 250).unref();
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

for (const svc of services) {
  const child = spawn(svc.command, {
    cwd: svc.cwd,
    shell: true,
    detached: process.platform !== "win32",
    env: { ...process.env, FORCE_COLOR: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });

  children.push(child);
  prefixStream(child.stdout, svc.name, svc.color, process.stdout);
  prefixStream(child.stderr, svc.name, svc.color, process.stderr);

  child.on("error", (err) => {
    process.stderr.write(
      `${svc.color}[${svc.name}]${reset} Failed to start: ${err.message}\n`
    );
    shutdown(1);
  });

  child.on("exit", (code) => {
    if (!shuttingDown) {
      process.stdout.write(
        `${svc.color}[${svc.name}]${reset} exited with code ${code ?? 0}\n`
      );
      shutdown(code ?? 0);
    }
  });
}
