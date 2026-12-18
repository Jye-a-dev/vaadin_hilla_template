import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const loadEnvFile = (filePath) => {
  if (!existsSync(filePath)) return;
  const content = readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
};

loadEnvFile(resolve(process.cwd(), '.env'));

const args = process.argv.slice(2);
const isWindows = process.platform === 'win32';
const mvnw = isWindows ? 'mvnw.cmd' : './mvnw';

const child = isWindows
  ? spawn('cmd.exe', ['/d', '/s', '/c', mvnw, ...args], {
      stdio: 'inherit',
      env: {
        ...process.env,
        PORT: process.env.PORT ?? '5000',
      },
    })
  : spawn(mvnw, args, {
      stdio: 'inherit',
      env: {
        ...process.env,
        PORT: process.env.PORT ?? '5000',
      },
    });

const forwardSignal = (signal) => {
  if (!child.killed) {
    child.kill(signal);
  }
};

process.on('SIGINT', () => forwardSignal('SIGINT'));
process.on('SIGTERM', () => forwardSignal('SIGTERM'));

child.on('exit', (code, signal) => {
  if (signal) {
    process.exit(1);
  }
  process.exit(code ?? 0);
});
