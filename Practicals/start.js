const { spawn } = require('node:child_process');
const { existsSync, mkdirSync } = require('node:fs');
const { connect } = require('node:net');
const { join } = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const children = new Set();
let stopping = false;

function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of children) child.kill();
}

function launch(label, executable, args) {
  const child = spawn(executable, args, { cwd: __dirname, stdio: 'inherit', windowsHide: true });
  children.add(child);
  child.once('error', error => { console.error(label + ':', error.message); stop(1); });
  child.once('exit', code => {
    children.delete(child);
    if (!stopping) {
      console.error(label + ' exited with code', code);
      stop(code || 1);
    }
  });
}

function mongoReady() {
  return new Promise(resolve => {
    const socket = connect(27017, '127.0.0.1');
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('error', () => resolve(false));
  });
}

async function main() {
  if (!process.env.MONGO_URI && !await mongoReady()) {
    const runtime = join(__dirname, '..', '.local-mongodb');
    const server = process.env.MONGOD_PATH || join(runtime, 'mongod.exe');
    if (!process.env.MONGOD_PATH && !existsSync(server)) throw new Error('Start local MongoDB or set MONGO_URI or MONGOD_PATH.');
    const data = join(runtime, 'data');
    mkdirSync(data, { recursive: true });
    launch('MongoDB', server, ['--dbpath', data, '--bind_ip', '127.0.0.1', '--port', '27017', '--logpath', join(runtime, 'mongod.log'), '--logappend']);
    for (let attempt = 0; attempt < 40; attempt += 1) {
      if (await mongoReady() || stopping) break;
      await delay(250);
    }
    if (!await mongoReady()) throw new Error('MongoDB did not start on 127.0.0.1:27017.');
  }
  if (stopping) return;
  launch('REST API', process.execPath, ['Week-05-REST-API/index.js']);
  launch('Employee API', process.execPath, ['Week-09-Employee-Management/backend/Server.js']);
  launch('Library API', process.execPath, ['Week-10-Online-Library/backend/Server.js']);
  launch('React', process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1']);
}

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
main().catch(error => { console.error(error.message); stop(1); });
