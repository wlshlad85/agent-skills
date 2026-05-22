# iPhone Mouse Controller for Mac mini M4

Turn your iPhone into a wireless trackpad for your Mac. A small Node.js server runs on
the Mac and serves a touch-optimized webpage; the iPhone connects over Wi-Fi and sends
gestures over a WebSocket. The server translates them into native mouse and keyboard
events.

## Features

- Trackpad-style cursor movement with adjustable sensitivity
- Single-tap left-click, two-finger-tap right-click
- Two-finger drag scrolling (natural-scroll toggle)
- Double-tap-then-drag for click-and-drag (selection, window move, etc.)
- Dedicated buttons for Left Click, Right Click, and a Scroll-Lock mode
- Text input field that sends keystrokes to the Mac
- Auto-reconnect, QR code on startup for one-tap pairing

## Requirements

- macOS 13+ on Apple Silicon (Mac mini M4 works)
- Node.js 18 or newer (`brew install node` or download from nodejs.org)
- Xcode Command Line Tools for the native module build:
  `xcode-select --install`
- iPhone on the same Wi-Fi network

## Install

```bash
cd iphone-mouse-controller
npm install
```

The `@nut-tree-fork/nut-js` dependency compiles a native module on first install. If it
fails, make sure Xcode CLT is installed and retry.

## Run

```bash
npm start
```

You will see something like:

```
┌─────────────────────────────────────────┐
│  iPhone Mouse Controller is running     │
├─────────────────────────────────────────┤
│  Open on your iPhone: http://192.168.1.42:3000 │
└─────────────────────────────────────────┘

Scan this QR code with your iPhone camera:

  █▀▀▀▀▀█ ▄ ▀▄▄▀▀ █▀▀▀▀▀█
  █ ███ █ ▄█ ▄ ▄  █ ███ █
  ...
```

Point your iPhone camera at the QR code and tap the notification, or type the URL into
Safari. Add it to your Home Screen ("Share → Add to Home Screen") for a full-screen,
zero-chrome experience.

## Granting permissions (first run)

macOS will block synthetic mouse and keyboard events until the controlling app has
**Accessibility** permission. The first time you run `npm start` and try to move the
cursor, macOS will either pop up a prompt or silently ignore the events.

1. Open **System Settings → Privacy & Security → Accessibility**.
2. Enable the terminal you ran `npm start` from (Terminal, iTerm, Warp, VS Code…).
3. Restart `npm start`.

If you launch the server from VS Code's integrated terminal, you have to grant access
to **Code** itself, not Node.

## Gestures

| Gesture | Action |
|---|---|
| 1-finger drag | Move cursor |
| 1-finger quick tap | Left click |
| 2-finger tap | Right click |
| 2-finger drag | Scroll |
| Double-tap then drag (without lifting on the second tap) | Click-and-drag |
| Scroll-Lock button | Toggle: 1-finger drag scrolls instead of moves |
| Text field + Send | Type characters on the Mac |
| Text field + Return key | Type characters and press Return |

Sensitivity, scroll speed, and natural-scroll direction live in the ⚙︎ settings sheet.

## Network notes

- The server binds to `0.0.0.0:3000`. Change the port with `PORT=4000 npm start`.
- macOS Firewall may prompt to allow incoming connections the first time. Click Allow.
- For routes through cellular or different Wi-Fi networks, you'd need a tunnel like
  Tailscale — but the default flow assumes both devices are on the same LAN.

## Project layout

```
iphone-mouse-controller/
├── package.json
├── server.js              Express + WebSocket, mouse/keyboard control
├── public/
│   ├── index.html         iPhone-optimized UI
│   ├── styles.css
│   └── app.js             Touch gesture handling, WS client
└── README.md
```

## Troubleshooting

**Cursor doesn't move.** Accessibility permission isn't granted to the process that
launched Node. Quit the terminal, grant access, then relaunch.

**`npm install` fails compiling a native module.** Install Xcode Command Line Tools
(`xcode-select --install`), delete `node_modules`, retry.

**iPhone can't reach the URL.** Confirm both devices are on the same Wi-Fi network and
that the printed IP matches what `ipconfig getifaddr en0` returns. Some "guest" Wi-Fi
networks block device-to-device traffic.

**Lag.** Move the Mac closer to the access point, or switch to 5 GHz. The protocol
sends ~120 messages/sec under continuous movement; on a healthy LAN the round-trip is
under 10 ms.
