# Recall Deployment Guide

## Single-Server Setup (Recommended for start)

### Requirements
- Node.js >= 25.6
- 1GB RAM minimum (2GB recommended)
- 10GB disk

### Quick Deploy

```bash
# Clone and install
git clone https://github.com/wlshlad85/recall.git
cd recall
npm ci

# Configure
cp .env.example .env
# Edit .env: set ADMIN_SECRET to something secure

# Start with systemd (Linux)
sudo cp recall.service /etc/systemd/system/
sudo systemctl enable recall
sudo systemctl start recall
```

### systemd Service File

```ini
[Unit]
Description=Recall API
After=network.target

[Service]
Type=simple
User=recall
WorkingDirectory=/opt/recall
ExecStart=/usr/bin/node --experimental-strip-types server.mjs
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=3002

[Install]
WantedBy=multi-user.target
```

### Reverse Proxy (nginx)

```nginx
server {
    listen 443 ssl;
    server_name recall.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3002;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### Health Check

```bash
curl http://localhost:3002/health
# {"status":"ok","ts":"...","version":"1.0.0"}
```

### Monitoring

Set up a cron job to check health every 5 minutes:
```bash
*/5 * * * * curl -sf http://localhost:3002/health || echo "Recall down" | mail -s "ALERT" rich@adaptivealpha.markets
```
