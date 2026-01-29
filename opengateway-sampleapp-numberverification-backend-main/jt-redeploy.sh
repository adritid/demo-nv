sudo -u ogw bash -lc 'cd /opt/ogw && git pull && npm ci --only=production'
sudo systemctl restart ogw
journalctl -u ogw -f   # watch logs