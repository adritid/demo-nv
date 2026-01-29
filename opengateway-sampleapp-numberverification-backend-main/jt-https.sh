# Install certbot for Nginx
sudo dnf install -y certbot python3-certbot-nginx  # or apt-get on Ubuntu
sudo certbot --nginx -d your.domain.tld -d www.your.domain.tld
# Auto-renewal timer is installed by default; verify:
systemctl list-timers | grep certbot