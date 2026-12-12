<div align="center">

<img src="assets/banner.svg" alt="Apex Highway Animated Banner" width="100%" />

<br />

<h3>High-speed top-down arcade highway racer with a custom hypercar, four dynamic biomes, live telemetry cockpit HUD, weather cycles, and customizable garage finishes.</h3>

</div>

---

## Live Gameplay Preview

<div align="center">
  <img src="assets/gameplay.gif" alt="Apex Highway Gameplay Preview" width="640" />
</div>

---

## Features

- **Full-Viewport Multi-Biome Map** — Drive seamlessly across four evolving 4-lane highway environments every 500 m with procedural asphalt grain, steel guardrails, racing rumble curbs, and roadside scenery.
- **Balanced Cockpit HUD** — Clean corner layout keeps the 4-lane highway unobstructed while presenting your **Score Card**, live **Speed Bar & km/h gauge**, **Biome & Level Progress**, **Weather Indicator**, and **Sound Bar** (mute toggle + real-time volume slider).
- **Custom Hypercar & 8 Traffic Vehicles** — High-resolution top-down sprites with 7 Garage paint finishes (`Sunburst`, `Crimson`, `Lime`, `Ocean`, `Violet`, `Magenta`, `Stealth`), chamfered chassis hitboxes, and lane-safe non-overlapping traffic spawning.
- **Dynamic Weather & Day/Night Cycle** — Smooth transitions through clear daylight, night driving with volumetric headlight beams and illuminated streetlamps, and rainstorms with wet asphalt reflections.
- **5 Power-Ups & Star Coins** — Collect <img src="coin.gif" width="18" height="18" alt="Star Coin" align="absmiddle" /> Star Coins (`+5` pts, `+10` with Double) and activate Shield, Magnet, Nitro, Double Points, and Slow-Mo pickups.
- **10 Unlockable Achievements & 3 Difficulties** — Persistent records, coins, volume preferences, and awards stored in `localStorage` across `Easy`, `Normal`, and `Hard` modes.

---

## Cockpit HUD Layout

| Region | Widget | Details |
| :--- | :--- | :--- |
| **Top-Left** | **Score Card** | Live race score, <img src="coin.gif" width="14" height="14" alt="Coin" align="absmiddle" /> coin count, distance driven (`m`), and saved personal best |
| **Below Score Card** | **Power-Up Chips** | Active ability badges with live countdown progress bars |
| **Top-Right (Row 1)** | **Sound Bar & Pause** | One-click mute/unmute (`🔊` / `🔉` / `🔇`), live `0–100%` volume slider synced with the Main Menu, and Pause (`⏸`) |
| **Top-Right (Row 2)** | **Speed & Telemetry Card** | Digital `km/h` speedometer, gradient **Speed Bar**, current **Level & Biome** name, level progress bar, and weather indicator (`☀️ Clear`, `🌙 Night`, `🌧️ Rain`) |

---

## Highway Biomes & Weather

| Distance Segment | Biome | Environment Highlights |
| :--- | :--- | :--- |
| `0 – 500 m` | **Sunburst Canyon** | Desert sandstone mesas, desert shrubs, red/white rumble curbs, and warm canyon asphalt |
| `500 – 1,000 m` | **Pacific Bridge** | Ocean causeway bridge with scrolling wave crests, coastal concrete shoulders, and sky-blue curbs |
| `1,000 – 1,500 m` | **Alpine Pass** | Mountain evergreen forest embankments, steel guardrails, and crisp alpine highway lanes |
| `1,500 – 2,000 m+` | **Midnight Metro** | Elevated urban expressway, illuminated rooftop blocks, glowing streetlamps, and headlight cones |

- **Day / Night Cycle**: Smooth cosine lighting transitions illuminate headlights and roadside lamps at night.
- **Rainstorms**: Appear dynamically from Level 3 onward, adding angled raindrops and wet highway specular reflections.

---

## Power-Ups & Achievements

### Power-Ups

| Icon | Power-Up | Duration | Effect |
| :---: | :--- | :--- | :--- |
| 🛡️ | **Shield** | Until hit | Absorbs one collision, smashes the oncoming car, and grants brief ghost frames |
| 🧲 | **Magnet** | `9 s` | Pulls nearby Star Coins directly toward your hypercar |
| 🚀 | **Nitro** | `5 s` | Boosts top speed, triggers twin exhaust flames, and smashes traffic on impact |
| ✖2 | **Double** | `12 s` | Doubles Star Coin score rewards (`+10` pts per coin) |
| ⏳ | **Slow-Mo** | `7 s` | Slows highway traffic and road speed for tight lane weaving |

### Achievements

| Icon | Award | Requirement |
| :---: | :--- | :--- |
| 🪙 | **First Coin** | Collect your first Star Coin |
| 💰 | **Coin Hunter** | Collect 10 coins in one race |
| 🤑 | **Treasure Trove** | Collect 30 coins in one race |
| ⭐ | **Rising Star** | Score 100 points in one race |
| 🏆 | **Road Legend** | Score 300 points in one race |
| 🛣️ | **Long Hauler** | Drive 1,000 m in one race |
| 🚀 | **Speed Demon** | Reach Level 5 |
| 💥 | **Wrecking Ball** | Smash 5 cars using Nitro or Shield |
| 🎁 | **Collector** | Pick up all 5 power-up types |
| 🌧️ | **Rain Rider** | Survive a rainstorm |

---

## Fleet & Assets

| Asset | Name | Role |
| :---: | :--- | :--- |
| <img src="player_car.png" width="44" alt="Player Hypercar" /> | **Apex Hypercar** | Player vehicle with 7 Garage paint finishes & Nitro flames |
| <img src="obstacle1.png" width="40" alt="Crimson Coupe" /> | **Crimson Coupe** | Highway traffic obstacle |
| <img src="obstacle2.png" width="40" alt="Cobalt GT" /> | **Cobalt GT** | Highway traffic obstacle |
| <img src="obstacle3.png" width="40" alt="Emerald Tuner" /> | **Emerald Tuner** | Highway traffic obstacle |
| <img src="obstacle4.png" width="40" alt="Titanium Sedan" /> | **Titanium Sedan** | Highway traffic obstacle |
| <img src="obstacle5.png" width="40" alt="City Taxi" /> | **City Taxi** | Highway traffic obstacle |
| <img src="obstacle6.png" width="40" alt="Highway Patrol" /> | **Highway Patrol** | Highway traffic obstacle |
| <img src="obstacle7.png" width="40" alt="Violet Roadster" /> | **Violet Roadster** | Highway traffic obstacle |
| <img src="obstacle8.png" width="40" alt="Charcoal SUV" /> | **Charcoal SUV** | Highway traffic obstacle |
| <img src="coin.gif" width="36" alt="Star Coin" /> | **Star Coin** | `+5` points (`+10` with Double active) |

---

## Controls

| Action | Keyboard | Touch / Mouse |
| :--- | :--- | :--- |
| **Steer Left / Right** | `←` `→` or `A` `D` | Hold `◀` / `▶` buttons or drag across the road |
| **Start / Play Again** | `Enter` or `Space` | Tap **Start Race** / **Play Again** |
| **Pause / Resume** | `P` or `Esc` | Tap `⏸` |
| **Mute / Unmute** | `M` | Tap `🔊` / `🔇` or drag the volume slider |

---

## Project Structure

```text
├── index.html                  # Vite HTML entry with OpenGraph & Twitter share card metadata
├── server.ts                   # Express + Vite server (port 3000) with dynamic OG URL injection
├── vite.config.ts              # Vite + React + Tailwind v4 + Vercel build-time OG URL plugin
├── vercel.json                 # Vercel static SPA deployment & cache configuration
├── tsconfig.json               # Strict TypeScript compiler configuration
├── public/
│   ├── og-preview.jpg          # 1200x630 social link preview card image
│   ├── player_car.png          # Player hypercar sprite
│   ├── obstacle1..8.png        # 8 highway traffic vehicle sprites
│   ├── coin.gif                # Animated star coin sprite
│   ├── game-logo.png           # App favicon, menu & loading emblem
│   └── *.mp3 / *.wav           # Engine loop, collision, coin collect, and menu audio
├── src/
│   ├── App.tsx                 # Root game stage & overlay composition
│   ├── index.css               # Tailwind CSS v4 & motorsport animations
│   ├── types/game.ts           # TypeScript game interfaces & state types
│   ├── data/gameConfig.ts      # Biomes, traffic specs, power-ups & achievements
│   ├── engine/
│   │   ├── audioEngine.ts      # Web Audio SFX & dynamic engine pitch mixer
│   │   ├── roadRenderer.ts     # Canvas 2D multi-biome map & particle renderer
│   │   └── useRaceEngine.ts    # 60fps simulation loop, spawner & collision hook
│   └── components/             # GameHud, MainMenu, SoundBar, GarageModal, AwardsModal
└── assets/
    ├── banner.svg              # Animated README hero banner
    └── gameplay.gif            # Live highway gameplay preview GIF
```

---

## Setup & Deployment Guide

### Prerequisites

- **Node.js** `18+` (recommended `20+` or `22+`)
- **npm** `9+`

### 1. Local Setup

```bash
# Clone the repository
git clone https://github.com/developerofjavaking-glitch/Car-Game.git
cd Car-Game

# Install dependencies
npm install

# Start the development server on port 3000
npm run dev
```

Open `http://localhost:3000` in your browser.

### 2. Type Check & Production Build

```bash
# Run strict TypeScript check (tsc --noEmit)
npm run lint

# Build production static bundle into dist/
npm run build
```

---

## Hosting on Vercel

This repository includes a pre-configured `vercel.json` tailored for Vite static hosting (`dist/`), immutable caching for sprites and audio, SPA routing rewrites, and automatic `og:image` / `og:url` resolution during Vercel builds (`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`) so shared links render rich preview cards on WhatsApp, Facebook, Telegram, Discord, and X.

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Push your repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your `Car-Game` repository.
3. Vercel automatically detects `vercel.json` and Vite:
   - **Framework Preset**: `Vite`
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** — your live URL will be ready in seconds.

### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Preview deployment
vercel

# Deploy to production
vercel --prod
```


