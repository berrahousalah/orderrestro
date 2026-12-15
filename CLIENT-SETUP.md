# OrderRestro — Client PC Setup & Daily Operation Guide

## 1. Prerequisites on the Client Windows PC
- **Node.js 22+** (`node -v`)
- **pnpm** (`corepack enable` or `npm install -g pnpm`)
- **PostgreSQL 16** running on port `5432` with database `nodedr_restaurant` and user `nodedr`

## 2. One-Time Setup on the Client PC
1. Verify `apps/backend/.env` has:
   - `DATABASE_URL="postgresql://nodedr:<password>@localhost:5432/nodedr_restaurant"`
   - A unique, strong `JWT_SECRET`
   - `COOKIE_SECURE=false` (required for plain `http://` LAN/mobile access)
   - `PORT=4001`
2. Open PowerShell **as Administrator** in this folder and run:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\client-setup.ps1
   ```
   This checks PostgreSQL, pushes the Prisma schema, generates the Prisma client, builds `@nodedr-restaurant/types`, `@nodedr-restaurant/backend`, and `web`, and opens TCP port `3000` in Windows Firewall.

## 3. Daily Operation
- Double-click **`start-restaurant.bat`** in the project root.
  - Starts the NestJS backend (`4001`) and Next.js frontend (`3000`) in minimized windows.
  - Opens `http://localhost:3000` in the default browser and prints the Mobile / LAN URL.
- To auto-start on Windows boot, create a shortcut to `start-restaurant.bat` in `shell:startup` (`Win + R` → `shell:startup`).

## 4. Mobile Phone / Waiter Access over Wi-Fi (LAN)
1. Ensure the PC's Wi-Fi/Ethernet network profile is set to **Private** in Windows Settings.
2. Assign a **static / reserved DHCP IP** to the Windows PC on the restaurant's router so its LAN IP never changes.
3. Connect the waiter/staff phone to the **same Wi-Fi network**.
4. Open Chrome (Android) or Safari (iPhone) and visit:
   `http://<PC-IPv4>:3000/login`
5. Tap **Add to Home Screen** (Chrome `⋮` menu or Safari **Share** button) to install it like a native app.
6. Keep `COOKIE_SECURE=false` in `apps/backend/.env` when using `http://` over LAN (setting `true` without HTTPS prevents mobile browsers from saving login cookies).
