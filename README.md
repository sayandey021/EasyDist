<p align="center">
  <img src="icon.png" alt="EasyDist Logo" width="128" height="128">
</p>

<h1 align="center">EasyDist</h1>

<p align="center">
  <strong>Your all-in-one software distribution helper</strong>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-supported-platforms">Platforms</a> •
  <a href="#-installation">Installation</a> •
  <a href="#%EF%B8%8F-development">Development</a> •
  <a href="#-license">License</a>
</p>

<p align="center">
  <a href="https://apps.microsoft.com/detail/9NZHV6S6MVQG">
    <img src="public/download-microsoft-store.png" height="60" alt="Download on the Microsoft Store">
  </a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://github.com/sayandey021/EasyDist/releases/latest">
    <img src="public/get-it-on-github.png" height="60" alt="Get it on GitHub">
  </a>
</p>

<p align="center">
  <a href="https://github.com/sayandey021/EasyDist/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-AGPL--3.0-orange?style=flat-square" alt="License">
  </a>
  &nbsp;
  <a href="https://apps.microsoft.com/detail/9NZHV6S6MVQG">
    <img src="https://img.shields.io/badge/Platform-Windows%2010%2F11-0078D4?style=flat-square&logo=windows11&logoColor=white" alt="Platform">
  </a>
</p>

---

## 🎯 Overview

**EasyDist** is a modern desktop application that simplifies software distribution by providing a unified hub for publishing your apps across 30+ platforms. Whether you're distributing games, mobile apps, or desktop software, EasyDist guides you through the submission process for each platform with step-by-step instructions and interactive wizards.

Built with Next.js and Tauri v2, EasyDist offers a beautiful Windows 11-style interface with Mica effects, smooth animations, and a premium user experience.

## ✨ Features

- **30+ Distribution Platforms** — Gaming stores, app stores, package managers, and more
- **Interactive Wizards** — Step-by-step config generators for complex platforms (Copr, Obtainium, IzzyOnDroid, etc.)
- **Platform Dashboard** — Beautiful grid/list/icon views with tag filtering and search
- **Verified Pricing Info** — Accurate fee information for each platform
- **One-Click Access** — Quick links to developer portals and submission pages
- **Modern UI** — Windows 11 Mica effects, Fluent Design, smooth animations

## 🎮 Supported Platforms

### Gaming
| Platform | Fee |
|----------|-----|
| Steam | $100/game |
| Epic Games Store | $100/game |
| Xbox (ID@Xbox) | Free |
| PlayStation | Invite-only |
| Nintendo | Apply required |
| GOG | Free (rev share) |
| Itch.io | Free |
| Game Jolt | Free |
| Poki | Free |
| Newgrounds | Free |

### Mobile
| Platform | Fee |
|----------|-----|
| Google Play Store | $25 one-time |
| Apple App Store | $99/year |
| Amazon Appstore | Free |
| Samsung Galaxy Store | Free |
| Huawei AppGallery | $150-250/year |
| F-Droid | Free |
| APKPure | Free |
| Uptodown | Free |
| Aptoide | Free |
| APKMirror | Free |
| IzzyOnDroid | Free |
| Obtainium | Free |
| OpenAPK | Free |
| Belberi | Free |
| AltStore PAL | Free |

### Desktop & Package Managers
| Platform | Fee |
|----------|-----|
| Microsoft Store | Free (MSIX) |
| Flathub | Free |
| Snap Store | Free |
| WinGet | Free |
| Chocolatey | Free |
| Scoop | Free |
| Homebrew | Free |
| AUR | Free |
| Nix | Free |
| Copr | Free |
| Open Build Service | Free |

### Commercial Portals
| Platform | Fee |
|----------|-----|
| Softonic | Free |
| Malavida | Free |

## 💻 Installation

### Download
Download the latest installer from the [Releases](https://github.com/sayandey021/EasyDist/releases) page:
- **Windows Installer (.exe)** — Standard NSIS installer
- **MSIX Package** — Microsoft Store style installation

### System Requirements
- Windows 10 version 1809 or later
- Windows 11 recommended for best UI experience

## 🛠️ Development

### Prerequisites
- [Node.js](https://nodejs.org/) 18.18 or newer (20 LTS recommended — see `.nvmrc`)
- [Rust](https://www.rust-lang.org/tools/install) stable toolchain
- WebView2 runtime (preinstalled on Windows 11)

### Setup
```bash
# Clone the repository
git clone https://github.com/sayandey021/EasyDist.git
cd EasyDist

# Install dependencies
npm install

# Run the UI in the browser (http://localhost:9002)
npm run dev

# Run the full desktop app with the Tauri shell
npm run tauri:dev
```

### Build
```bash
# Production desktop build
npm run tauri:build

# Windows installer (.exe / NSIS)
npm run tauri:build:nsis

# Windows installer (.msi)
npm run tauri:build:msi

# Microsoft Store package (.msix)
npm run tauri:build:msix
```

### Quality checks
```bash
npm run typecheck   # TypeScript
npm run build       # Next.js static export
npm run clean       # Remove build caches, keep installers in dist/
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the repository layout and contribution conventions.

## 🏗️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, static export) with React 18
- **Desktop Shell:** [Tauri v2](https://v2.tauri.app/) (Rust)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Windows Effects:** Native Mica / Fluent backdrops provided by Tauri

## 📄 License

This project is licensed under the [AGPL-3.0 License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a Pull Request. Bug reports and platform requests use the templates under `.github/ISSUE_TEMPLATE/`.

## ☕ Support

If you find EasyDist helpful, consider supporting the development:

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/G2G21P82AA)

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/sayandey021">Sayan Dey</a>
</p>
