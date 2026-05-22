import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { networkInterfaces } from 'os';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import qrcode from 'qrcode-terminal';
import {
  mouse,
  Point,
  Button,
  keyboard,
  Key,
} from '@nut-tree-fork/nut-js';

mouse.config.autoDelayMs = 0;
keyboard.config.autoDelayMs = 0;

const __dirname = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(express.static(join(__dirname, 'public')));

const server = createServer(app);
const wss = new WebSocketServer({ server });

let dragging = false;

async function handleMessage(msg) {
  switch (msg.type) {
    case 'move': {
      const { x, y } = await mouse.getPosition();
      await mouse.setPosition(new Point(x + msg.dx, y + msg.dy));
      return;
    }
    case 'click':
      await mouse.leftClick();
      return;
    case 'rightClick':
      await mouse.rightClick();
      return;
    case 'doubleClick':
      await mouse.doubleClick(Button.LEFT);
      return;
    case 'scroll':
      if (msg.dy > 0) await mouse.scrollDown(msg.dy);
      else if (msg.dy < 0) await mouse.scrollUp(-msg.dy);
      if (msg.dx > 0) await mouse.scrollRight(msg.dx);
      else if (msg.dx < 0) await mouse.scrollLeft(-msg.dx);
      return;
    case 'dragStart':
      if (!dragging) {
        await mouse.pressButton(Button.LEFT);
        dragging = true;
      }
      return;
    case 'dragEnd':
      if (dragging) {
        await mouse.releaseButton(Button.LEFT);
        dragging = false;
      }
      return;
    case 'key':
      if (msg.key && Key[msg.key] !== undefined) {
        await keyboard.pressKey(Key[msg.key]);
        await keyboard.releaseKey(Key[msg.key]);
      }
      return;
    case 'type':
      if (typeof msg.text === 'string' && msg.text.length > 0) {
        await keyboard.type(msg.text);
      }
      return;
    case 'ping':
      return;
    default:
      console.warn('Unknown message type:', msg.type);
  }
}

wss.on('connection', (ws, req) => {
  const addr = req.socket.remoteAddress;
  console.log(`Client connected from ${addr}`);

  ws.on('message', async (data) => {
    let msg;
    try {
      msg = JSON.parse(data.toString());
    } catch {
      return;
    }
    try {
      await handleMessage(msg);
    } catch (err) {
      console.error('Action failed:', err.message);
    }
  });

  ws.on('close', async () => {
    if (dragging) {
      try {
        await mouse.releaseButton(Button.LEFT);
      } catch {}
      dragging = false;
    }
    console.log(`Client ${addr} disconnected`);
  });
});

function getLocalIP() {
  const nets = networkInterfaces();
  const candidates = [];
  for (const name of Object.keys(nets)) {
    for (const iface of nets[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        candidates.push({ name, address: iface.address });
      }
    }
  }
  const preferred = candidates.find((c) => /^en\d/.test(c.name));
  return (preferred || candidates[0])?.address || 'localhost';
}

server.listen(PORT, '0.0.0.0', () => {
  const ip = getLocalIP();
  const url = `http://${ip}:${PORT}`;
  console.log('\n┌─────────────────────────────────────────┐');
  console.log('│  iPhone Mouse Controller is running     │');
  console.log('├─────────────────────────────────────────┤');
  console.log(`│  Open on your iPhone: ${url.padEnd(18)}│`);
  console.log('└─────────────────────────────────────────┘\n');
  console.log('Scan this QR code with your iPhone camera:\n');
  qrcode.generate(url, { small: true });
  console.log('\nMake sure your iPhone is on the same Wi-Fi network.');
  console.log('If the cursor does not move, grant Terminal/iTerm Accessibility access:');
  console.log('  System Settings → Privacy & Security → Accessibility\n');
});
