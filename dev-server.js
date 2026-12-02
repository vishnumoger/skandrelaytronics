import { spawn } from "node:child_process";

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const api = spawn(npmCommand, ["run", "server"], {
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "development" },
  shell: process.platform === "win32",
});
const vite = spawn(npmCommand, ["run", "dev:vite"], {
  stdio: "inherit",
  env: process.env,
  shell: process.platform === "win32",
});

const stop = () => {
  api.kill();
  vite.kill();
};

process.on("SIGINT", stop);
process.on("SIGTERM", stop);
