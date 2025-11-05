```
 ██████████                          █████    ███████████                     █████                █████           
▒▒███▒▒▒▒███                        ▒▒███    ▒▒███▒▒▒▒▒███                   ▒▒███                ▒▒███            
 ▒███   ▒▒███  ██████   ██████    ███████     ▒███    ▒███  ██████    ██████  ▒███ █████  ██████  ███████    █████ 
 ▒███    ▒███ ███▒▒███ ▒▒▒▒▒███  ███▒▒███     ▒██████████  ▒▒▒▒▒███  ███▒▒███ ▒███▒▒███  ███▒▒███▒▒▒███▒    ███▒▒  
 ▒███    ▒███▒███████   ███████ ▒███ ▒███     ▒███▒▒▒▒▒▒    ███████ ▒███ ▒▒▒  ▒██████▒  ▒███████   ▒███    ▒▒█████ 
 ▒███    ███ ▒███▒▒▒   ███▒▒███ ▒███ ▒███     ▒███         ███▒▒███ ▒███  ███ ▒███▒▒███ ▒███▒▒▒    ▒███ ███ ▒▒▒▒███
 ██████████  ▒▒██████ ▒▒████████▒▒████████    █████       ▒▒████████▒▒██████  ████ █████▒▒██████   ▒▒█████  ██████ 
▒▒▒▒▒▒▒▒▒▒    ▒▒▒▒▒▒   ▒▒▒▒▒▒▒▒  ▒▒▒▒▒▒▒▒    ▒▒▒▒▒         ▒▒▒▒▒▒▒▒  ▒▒▒▒▒▒  ▒▒▒▒ ▒▒▒▒▒  ▒▒▒▒▒▒     ▒▒▒▒▒  ▒▒▒▒▒▒  
                                                                                                                   
```

# 🧠 Dead Packets Homepage

This is the **landing page and login portal** for my self-hosted services at **deadpackets.net**.
All linked services (Vaultwarden, Jellyfin, Nextcloud, etc.) are only accessible **via my private WireGuard VPN**.

---

## 🚀 Overview

This static site serves as a **simple dashboard** for my self-hosting stack.
It’s deployed to **Cloudflare Pages** for global CDN coverage and points to internal services hosted on my home lab or VPS.

### 🔗 Linked Services

| Service        | Subdomain                        | Description |
|----------------|----------------------------|--------------|
| Vaultwarden    | `vault.deadpackets.cloud`        | Self-hosted password manager |
| Jellyfin       | `media.deadpackets.cloud`        | Personal media streaming |
| Nextcloud      | `nextcloud.deadpackets.cloud`    | Private cloud and file sync |
| Dev Environment| `dev.deadpackets.cloud`          | Internal development/testing |
| Status         | `status.deadpackets.cloud`       | Uptime Kuma instance |

---

## 🏗️ Tech Stack

- **Frontend:** Plain HTML, CSS, JS
- **Font:** Roboto Mono (self-hosted)
- **Hosting:** Cloudflare Pages
- **Reverse Proxy / VPN:** WireGuard + Caddy (planned)
- **Version Control:** Git (self-hosted mirror)

---

## ⚙️ Local Development

```bash
git clone git@github.com:yourusername/deadpackets-home.git
cd deadpackets-home
# Serve locally
python3 -m http.server 8080
# or use browser-sync for live reload
browser-sync start --server --files "*"
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

---

## 🚢 Deployment

This repo is connected to **Cloudflare Pages**.
Each push to `main` automatically rebuilds and deploys the static site.

**Manual Deploy (optional):**
```bash
hugo --minify
wrangler pages deploy ./public --project-name deadpackets
```

*(If you rebuild this as a Hugo site later, replace `hugo` with your build command.)*

---

## 🔐 Access Notes

All backend services are **restricted to the WireGuard network** for security.
External access to subdomains will fail unless the user is connected to the VPN.

> ⚠️ TODO:
> - [ ] Set up WireGuard server and client configs
> - [ ] Configure reverse proxy for internal services
> - [ ] Add SSL via Cloudflare or Caddy
> - [ ] Migrate uptime monitoring and Vaultwarden to new VPS

Plus more to come. This project will probably grow over time, so this section will likely change.

---

## 🧩 License

MIT — free to reuse or adapt, but this setup is tuned for **self-hosting + privacy** workflows.

---

**Author:** [jasonevensen.com](Jason Evensen)
**Project:** Dead Packets
**Goal:** Build a self-hosted infrastructure from the ground up — one packet at a time.
