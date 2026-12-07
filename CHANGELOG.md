# EasyDist Changelog

All notable changes to the EasyDist distribution helper platform are documented in this file.

---

# EasyDist v1.8.1

**Release Date:** December 5, 2026

EasyDist **v1.8.1** adds **YouTube Playables**, Google's instant HTML5 game surface inside YouTube, and wires it into every navigation surface of the app.

## 🚀 What's New & Enhancements

### 🎮 Gaming & Web Marketplaces
*   **YouTube Playables (`/youtube-playables`):** Added distribution guidance for Google's gaming surface inside YouTube. Covers early access developer onboarding, Playables SDK lifecycle integration (`ytgame`), ads-based monetization (pre-roll, interstitial, rewarded), cloud saves, Test Suite validation, and certification requirements across 100+ countries and regions.

### 🔍 Platform UI, Navigation & Vector Logos
*   **Vector Logo:** Added `public/logos/youtube-playables.svg` and registered it in `PlatformLogos` alongside the existing store marks.
*   **Dashboard Card:** Added a YouTube Playables tile to the Gaming grid on the main dashboard, tagged `Early Access`, `Ad Revenue`, `Games`, `Web` and `HTML5`.
*   **Sidebar & Search:** Registered the platform in `gamingItems` and the `ALL_PLATFORMS` index, so it resolves from both the sidebar and the title bar search.

---

# EasyDist v1.8.0

**Release Date:** November 15, 2026

EasyDist **v1.8.0** delivers a major expansion to software and game distribution coverage, adding **14 platforms** spanning Gaming, Commercial & Mobile Stores, Windows Portable Ecosystems, Linux Packaging, Language & Runtime Package Registries, and Creative & Engine Marketplaces.

## 🚀 What's New & Enhancements

### 🎮 Gaming & Web Marketplaces
*   **Humble Bundle (`/humble-bundle`):** Added complete distribution guide for Humble Store and Humble Widget. Covers DRM-free and Steam key delivery, charity donation splits, developer revenue shares (up to 95% via widget, 75% store), and developer application workflows.
*   **CrazyGames (`/crazygames`):** Added distribution support for the premier browser gaming platform. Details HTML5 / WebGL game publishing, revenue share from video/banner ads, SDK integration for achievements and rewarded ads, and global reach to 30M+ monthly active players.

### 📱 Commercial & Mobile App Stores
*   **TapTap Developer Center (`/taptap`):** Added developer guide for TapTap global and mainland gaming store. Features 0% platform revenue share for games with no in-app billing / standard payment, TapTap SDK (cloud saves, leaderboard, TapTap login), and pre-registration community tools.
*   **QooApp Developer Platform (`/qooapp`):** Added distribution documentation for the leading Asian anime/manga gaming community. Includes multilingual store listing optimization, direct APK distribution, and developer portal sign-up.

### 🪟 Windows & 🐧 Linux Ecosystems
*   **PortableApps.com (`/portableapps`):** Integrated documentation for the PortableApps format (`.paf.exe`). Details PAF specification, PortableApps Launcher generator, zero-install portable deployment without registry pollution, and inclusion in the official PortableApps platform directory.
*   **AppImageHub (`/appimagehub`):** Added packaging and directory listing guide for AppImage. Explains universal single-file Linux binaries, AppStream desktop metadata integration (`appstreamcli`), GitHub Releases publishing, and automatic AppImageHub catalog synchronization.

### 📦 Language & Runtime Package Registries
*   **Maven Central (`/maven`):** Dedicated guide for JVM library publishing to Maven Central via Sonatype Central Portal (`central.sonatype.com`). Details namespace verification, GPG artifact signing, `pom.xml` requirements, and automated deployment.
*   **Gradle (`/gradle`):** Dedicated guide for Gradle build automation, publishing to the Gradle Plugin Portal (`plugins.gradle.org`) using `com.gradle.plugin-publish`, standalone application distribution (`distZip`, `distTar`), and Gradle wrapper distribution.
*   **RubyGems (`/rubygems`):** Added complete Ruby gem authoring and publishing guide. Features `.gemspec` configuration, `gem build`, multi-factor authentication (MFA) security requirements, and `gem push` commands.
*   **CPAN / MetaCPAN (`/cpan`):** Added guide for Perl distribution via PAUSE (Perl Authors Upload Server). Details `Makefile.PL` / `Build.PL`, documentation testing, PAUSE account setup, and MetaCPAN indexing.
*   **Conda & Conda-Forge (`/conda`):** Full packaging guide for scientific and multi-language cross-platform binaries. Covers `meta.yaml` recipe architecture, `conda-build`, Conda-Forge feedstock PR workflow, and automated multi-architecture building.

### 🎨 Creative & Engine Marketplaces
*   **Blender Extensions (`/blender-extensions`):** Added guide for the official Blender 4.2+ Extensions Platform (`extensions.blender.org`). Covers `blender_manifest.toml`, Python add-on packaging, online community approval, and in-app one-click installs.
*   **Unity Asset Store (`/unity-asset-store`):** Comprehensive guide for Unity Publisher Portal. Includes Package Manager (UPM) standard structure, publisher submission guidelines, 70% revenue split, and Asset Store Tools package validation.
*   **Fab (`/fab`):** Added distribution guide for Epic Games' unified digital marketplace (Fab, formerly Unreal Engine Marketplace). Details 88/12 developer-first revenue split, plugin/asset packaging criteria, code and content guidelines, and Fab developer onboarding.

### 🔍 Platform UI, Navigation & Vector Logos
*   **Custom Vector Assets:** Designed and integrated dedicated SVG logos for all platforms in `public/logos/`, including distinct logos for Apache Maven and Gradle.
*   **Unified Search & Navigation:** Added all platforms to `ALL_PLATFORMS` search index in TitleBar and categorized sidebar navigation across Windows, Linux, Commercial, Games, Package Managers, and Other.
*   **Interactive Dashboard Cards:** Integrated all platforms into the main EasyDist dashboard categorized grids.

---

# EasyDist v1.7.2

**Release Date:** November 15, 2026

EasyDist **v1.7.2** introduces a complete brand identity overhaul with new multi-resolution application icons across all desktop and mobile platforms, native bundling of UI logo assets, adds **Roblox** as a supported game distribution platform with under-16 audience fee guidance, and clarifies refundable fee policies for Steam and Roblox.

## 🚀 What's New & Enhancements

### 🎨 Brand Identity & App Icon Overhaul
*   **New Brand Identity:** Replaced legacy icons with a sleek new rocket-and-package cube brand icon across the entire application ecosystem.
*   **Complete Multi-Platform Icon Suite:**
    *   **Windows:** Generated multi-resolution `icon.ico` (256x256, 128x128, 64x64, 48x48, 32x32, 16x16) and Windows Store MSIX/AppX assets (`StoreLogo.png`, `Square44x44Logo.png`, `Square71x71Logo.png`, `Square150x150Logo.png`, `Square310x310Logo.png`, etc.).
    *   **macOS:** Generated retina `icon.icns` (1024x1024).
    *   **Linux & Tauri:** Generated standard PNG sizes (`32x32`, `64x64`, `128x128`, `128x128@2x`, `icon.png`).
    *   **Mobile Platforms:** Full Android adaptive mipmap suite (`mipmap-hdpi`, `mdpi`, `xhdpi`, `xxhdpi`, `xxxhdpi` foreground & round) and iOS AppIcon suite (20x20 through 1024x1024).
    *   **Project & Store Assets:** Updated `assets/icons/` (`1080X1080.ico`, `1080X1080.png`, `300X300.png`, `150X150.png`, `71X71.png`), root `icon.png`, `.idx/icon.png`, and `public/favicon.ico`.
*   **In-App Logo Bundling Fix:** Converted runtime relative string image paths (`src="/icon.png"`) in `TitleBar` and `AppSidebar` to direct static module imports (`import appLogo from '../../public/icon.png'`), eliminating 404 broken image rendering in Next.js Turbopack and desktop offline contexts.

### 🎮 New Gaming Platform: Roblox Creator Hub
*   **Roblox Distribution Support:** Added Roblox to the **Games** section with comprehensive distribution, monetization, and technical documentation.
*   **Brand Vector & High-Res Logos:** Generated and integrated high-resolution supersampled `roblox.png` and vector `roblox.svg` into the platform icon registry.
*   **Dedicated Platform Guide (`/roblox`):** Created a comprehensive guide detailing:
    *   Zero-maintenance multiplayer cloud servers and cross-platform instant play (PC, Mac, iOS, Android, Xbox, PlayStation, Meta Quest).
    *   Monetization streams (DevEx Robux-to-fiat cashout, Developer Products, Game Passes, Subscriptions).
    *   Step-by-step publishing workflow from Roblox Studio to Creator Hub place deployment.
*   **Youth Safety & Under-16 Audience Guidelines:** Highlighted the requirement and process for the **1,000 Robux refundable fee** when making experiences discoverable to players under 16 years of age.

### 💰 Store Policy & Refundable Fee Clarifications
*   **Steam Direct Fee Recovery:** Updated the Steam dashboard card, tags, and documentation to explicitly emphasize that the $100 USD Steam Direct deposit is **fully refundable** once the game generates $1,000 in gross revenue.
*   **Roblox Audience Fee Terms:** Clarified the refundable nature of the 1,000 Robux under-16 audience access fee across tags and platform guides.

### 📦 Platform & Core Synchronization
*   **Version 1.7.2 Bump:** Synchronized version across `package.json`, `package-lock.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`, and `src-tauri/Cargo.lock`.

---

# EasyDist v1.7.1 Release Notes

**Release Date:** September 14, 2026

EasyDist **v1.7.1** delivers critical startup performance and visual polish fixes, completely eliminating the white and black flash screens on Windows launch for a seamless, instant-open desktop experience.

## 🚀 Performance & UX Improvements

### Zero-Flash Startup Experience
*   **Eliminated White & Black Flash Screens:** Fixed the startup flicker where WebView2 rendered a default white canvas followed by an empty black screen while Next.js components initialized.
*   **Hidden Window Initialization:** Configured native desktop window with `"visible": false` and `"backgroundColor": "#1f1f23"` in `tauri.conf.json`, keeping the window invisible until layout and components are painted.
*   **Dark Theme Pre-rendering:** Baked `dark` class and baseline dark background styling directly into the root `<html>` and `<body>` tags and base CSS layer, preventing Flash of Unstyled Theme (FOUT) before hydration.
*   **Frame-Synchronized Window Reveal:** Integrated `requestAnimationFrame` on TitleBar client mount to reveal the window seamlessly only after the initial frame has been rendered by React.

### Rust Backend & Desktop Bridge Hardening
*   **Dedicated Window Show Command:** Implemented `show_main_window` Tauri command with capability permissions (`core:window:allow-show`, `core:window:allow-set-focus`) for safe window reveals from the frontend.
*   **Startup Safety Fallback:** Added a background fallback thread in Tauri's `.setup()` hook to automatically reveal the window after a 3-second timeout if frontend execution is ever delayed, ensuring the app is never stuck hidden.
*   **Unified Desktop Bridge (`desktop.ts`):** Added cross-platform `showWindow()` helper with dual Tauri v2 and Electron fallback support.

---

# EasyDist v1.7.0 Release Notes

**Release Date:** September 6, 2026

We are thrilled to announce **EasyDist v1.7.0**! This milestone release marks the complete migration of EasyDist from Electron to a blazing-fast, Rust-powered **Tauri v2** desktop core, coupled with a comprehensive responsive UI overhaul across all 73 platform pages, enhanced sidebar navigation memory, and automated multi-format packaging pipelines.

## 🚀 Highlights & Architectural Upgrades

### Next-Gen Desktop Architecture (Tauri v2)
*   **Tauri v2 Migration:** Replaced the heavy Electron runtime with a high-performance, memory-efficient Tauri v2 desktop core written in Rust.
*   **Instant Startup & Low Resource Footprint:** Reduced idle memory consumption and dramatically accelerated application launch and hot-reload times.
*   **Single-Instance Window Manager:** Built-in single-instance lock that automatically focuses and restores the active window when a secondary instance is launched.
*   **Native External Link Routing:** Integrated `@tauri-apps/plugin-opener` for seamless, safe dispatch of external web links into the user's default browser.
*   **Frameless Titlebar & Window Controls:** Full parity for the custom Windows 11 frameless titlebar with native `data-tauri-drag-region` window dragging, double-click to maximize, and smooth theme toggling.
*   **Fluent UI Exit Confirmation:** Native interception of window close events to present EasyDist's custom exit confirmation dialog with persistent preference storage.

## 🎨 UI & UX Improvements

### Responsive Resources Cards (All 73 Pages)
*   **Adaptive 3-Column Layout:** Upgraded top overview containers across all 73 storefronts and package manager pages to `grid-cols-1 lg:grid-cols-3`, preventing column squeeze on compact and windowed displays.
*   **Word Wrapping & Dynamic Heights:** Replaced fixed-height `whitespace-nowrap` buttons with `h-auto min-h-10 py-2.5 px-3.5 whitespace-normal` and `line-clamp-2 break-words` text wrapping for long resource titles.
*   **Fixed-Position Action Icons:** Added `shrink-0` to all `<ExternalLink />` icons, ensuring they remain crisply bounded inside button borders without clipping.

### Sidebar Scroll Position Stability
*   **Navigation Scroll Retention:** Fixed sidebar scrolling behavior so navigating between platforms and categories maintains the exact scroll position without resetting to the top of the list.

## 📦 Build & Packaging Pipeline

### Automated MSIX & Installer Tools
*   **Windows Store MSIX Builder (`build-msix.bat`):** Introduced a one-click automated MSIX packager leveraging Windows SDK `MakeAppx.exe` to build store-ready `.msix` packages directly from Tauri release binaries.
*   **Multi-Format Installers:** Added dedicated scripts for building standalone Windows **NSIS** (`npm run tauri:build:nsis`) and **MSI** (`npm run tauri:build:msi`) installer packages.
*   **Synchronized Version Tooling (`change-version.bat`):** Upgraded version changer script to atomically sync versions across `package.json`, `src-tauri/tauri.conf.json`, `src-tauri/Cargo.toml`, and the Titlebar/Settings UI.
*   **Disk Space Cleanup (`npm run clean:all`):** Added automated build cache cleanup utilities that wipe intermediate Rust/Cargo and Next.js target files, reclaiming gigabytes of disk space on demand.

---

# EasyDist v1.6.0 Release Notes

**Release Date:** September 6, 2026

We are thrilled to announce **EasyDist v1.6.0**! This major release adds the brand new **Other** storefront category dedicated to developer tooling, IDEs, and productivity extension marketplaces—headlined by **VS Code Marketplace** and **JetBrains Marketplace**.

## 🚀 New Features

### Other Storefronts (New Category)
*   **New Storefront Category:** Added dedicated **Other** category in the sidebar navigation, titlebar breadcrumbs, and dashboard tabs, connecting developers to the world's most vital code editor and tooling ecosystems.
*   **VS Code Marketplace:** Complete publishing guide for Visual Studio Code extensions, Microsoft Azure DevOps publisher accounts, Personal Access Tokens (PAT), and the `@vscode/vsce` CLI tool.
*   **JetBrains Marketplace:** Comprehensive guide for IntelliJ IDEA, PyCharm, WebStorm, Android Studio, and Fleet plugins, covering Gradle IntelliJ Platform Plugin 2.0, verification, and Marketplace Billing monetization.
*   **Open VSX Registry:** Vendor-neutral, Eclipse Foundation-backed open-source extension registry supporting VSCodium, Gitpod, and Eclipse Theia via the `ovsx` CLI.
*   **Sublime Text Package Control:** Integration guide for Sublime Text 3 & 4 packages, automated Git tag crawling, and GitHub pull request submissions.
*   **Eclipse Marketplace:** Complete guide for Eclipse IDE plugins and Eclipse RCP solutions, featuring p2 update site hosting, Eclipse Marketplace Client (MPC), and 1-click drag-and-drop installation.
*   **Obsidian Community Plugins:** Decentralized publishing workflow for Obsidian markdown plugins with GitHub Releases asset hosting and `obsidian-releases` pull requests.
*   **Raycast Store:** Full guide for building keyboard-first productivity launcher extensions using React, TypeScript, `@raycast/api`, and monorepo submissions.
*   **Figma Community:** Publishing workflow for Figma and FigJam plugins, widgets, and design systems, including desktop client publishing and integrated Stripe creator payouts.
*   **Custom Vector Assets:** Designed and integrated 8 high-resolution SVG logos for all newly supported marketplaces.

---

# EasyDist v1.5.0 Release Notes

**Release Date:** August 29, 2026

We are excited to announce the release of **EasyDist v1.5.0**! This major release introduces a brand new category of distribution storefronts: **Browser Extension Stores**, bringing complete guides, vector branding, and publishing workflows for the world's leading browser extension marketplaces.

## 🚀 New Features

### Browser Extension Stores (New Category)
*   **New Storefront Category:** Added dedicated **Browser Extensions** tab and sidebar navigation supporting the world's leading web browser add-on marketplaces.
*   **Chrome Web Store:** Full guide for Manifest V3, $5 developer fee, Chromium ecosystem reach (Chrome, Brave, Arc, Vivaldi), and CWS Developer Dashboard links.
*   **Firefox Add-ons (AMO):** Complete documentation for WebExtensions API, free registration, automated signing tools (`web-ext`), and Firefox for Android extension support.
*   **Edge Add-ons:** Dedicated guide for Edge Partner Center publishing, free registration, and 1-click Chrome Web Store import tools.
*   **Opera Add-ons:** Guide covering Opera One and Opera GX gaming browser extension publishing, Sidebar Action APIs, and developer portals.
*   **Safari Web Extensions:** Comprehensive guide for Apple Safari extension packaging (`safari-web-extension-converter`), Xcode app wrapping, and universal macOS/iOS/iPadOS/visionOS distribution.
*   **Greasy Fork Integration:** Complete publishing guide for the world's leading user script repository, Tampermonkey/Violentmonkey integration, and automated GitHub sync.
*   **OpenUserJS Integration:** Guide for open-source userscript distribution, GitHub/Gist synchronization, and collaborative script issue tracking.
*   **Naver Whale Store:** Dedicated guide for Naver Whale extensions, custom Sidebar Action APIs, dual tab support, and Asian Chromium market distribution.
*   **Custom Vector Assets:** Designed and integrated high-resolution SVG logos for all 8 browser extension and script marketplaces.

## 🎨 UI & UX Improvements

### Responsive Multi-Word Category Tabs
*   **Dynamic Two-Line Stacking:** Optimized the category navigation tabs bar for smaller window widths. Multi-word platform tabs (e.g. *Open Source*, *Closed Source*, *Source Control*, *Language Managers*, *Browser Extensions*) automatically stack their words vertically top-and-bottom to conserve horizontal footprint, preventing tab overflow and truncation on compact window sizes.

---

# EasyDist v1.4.5 Release Notes

**Release Date:** August 29, 2026

We are excited to announce the release of **EasyDist v1.4.5**! This update introduces major new commercial OEM app stores to EasyDist, along with a newly redesigned, animated light/dark mode hero experience.

## 🚀 New Features

### Xiaomi GetApps Integration
*   Added full distribution documentation and guide for **Xiaomi GetApps** (HyperOS & MIUI).
*   Direct access to the Xiaomi Global Developer Console (`global.developer.mi.com`), Submission Guide, and Developer Support.
*   Comprehensive details on zero-fee developer registration, 70/30 revenue share model, and device coverage (Xiaomi, Redmi, POCO).
*   Added custom high-resolution SVG logo.

### OPPO App Market Integration
*   Added complete distribution documentation and guide for **OPPO App Market**.
*   Direct links to the OPPO Open Platform (`open.oppomobile.com`), Global Developer Portal, and development documentation.
*   Covers publishing workflows for ColorOS, OxygenOS, and Realme UI across OPPO, OnePlus, and Realme devices.
*   Added custom high-resolution SVG logo.

### Vivo V-Appstore Integration
*   Added full distribution overview and guide for **Vivo V-Appstore**.
*   Direct links to the vivo Developer Platform (`developer.vivo.com`), Developer Documentation, and Customer Service support.
*   Covers publishing guidelines for Funtouch OS and OriginOS across vivo and iQOO smartphones and devices.
*   Added custom high-resolution SVG logo.

## 🎨 UI & UX Improvements

### Dynamic Light & Dark Mode Hero Banner
*   **Theme-Aware Hero Assets:** The dashboard hero banner now features dedicated, high-resolution visuals tailored specifically for light and dark themes.
*   **Smooth Switch Animation:** Emulates an animated cross-fade with subtle scale zooming when toggling between light and dark modes.
*   **Adaptive Gradient Overlays:** Added morphing contrast overlays ensuring optimal typography contrast in both light and dark themes.

### Seamless Theme Transition Wave
*   **Artifact-Free Ripple Animation:** Enhanced the circular view-transition effect across the TitleBar and Sidebar theme toggles. The transition wave now emanates cleanly from the clicked trigger button in both light and dark directions without clipping artifacts, dark shadow lines, or raster boundary glitches.

### Navigation & Discovery
*   Integrated all three stores alphabetically into the **Commercial** sidebar group and **TitleBar** breadcrumb resolution.
*   Added full search querying and tag filtering support for Xiaomi GetApps, OPPO App Market, and Vivo V-Appstore on the Dashboard.

---

# EasyDist v1.4.3 Release Notes

**Release Date:** August 05, 2026

We are excited to announce the release of **EasyDist v1.4.3**! This update focuses heavily on optimization, significantly reducing the app's footprint and refining the build pipeline.

## 🛠️ Fixes & Optimizations

### Massive Size Reduction
*   **App Size Slashed:** Drastically reduced the installed application size from **~800 MB to ~165 MB**.
*   **Dependency Optimization:** Reorganized `package.json` to move massive frontend UI libraries (Next.js, React, Tailwind, etc.) to `devDependencies`, ensuring only essential runtime dependencies are bundled by Electron.
*   **Icon Build Optimization:** Prevented redundant duplication of the 1MB `icon.png` asset across multiple target sizes, saving an additional 8 MB from the final MSIX bundle.

### Taskbar Icon Fix
*   **Full-size Icons:** Fixed an issue where the EasyDist logo appeared smaller than other apps in the Windows Taskbar and Start Menu. The MSIX build script now generates special "unplated" TargetSize assets, forcing Windows to render the icon edge-to-edge without a padded background plate.

### Build Script Improvements
*   **Automatic Cleanup:** Updated `build-msix.ps1` to automatically delete all temporary packaging folders (`win-unpacked`, `__appx-x64`) and configuration files after a successful build. The `dist/` folder now remains completely clean, containing only the final `.exe` and `.msix` artifacts.

---

# EasyDist v1.4.2 Release Notes

**Release Date:** July 13, 2026

We are excited to announce the release of **EasyDist v1.4.2**! This quick follow-up update introduces Launchpad to our growing list of platforms and optimizes the desktop application bounds.

## 🚀 New Features

### Launchpad Integration
*   Added **Launchpad** (Canonical's software collaboration platform) to the Source Control sections of the dashboard and sidebar.
*   Included a dedicated informational page detailing its features, pricing, and how to utilize Personal Package Archives (PPAs).
*   Added an official, high-quality Launchpad logo to the UI.

## 🎨 UI & UX Improvements
*   **Optimal Window Sizing:** Re-adjusted the minimum window bounds to `1200x800`. This completely removes the "lowest possible ratio" constraints from the previous patch, ensuring the application always remains in its intended, expansive "App Store" layout mode without breaking.

---


# EasyDist v1.4.1 Release Notes
**Release Date:** July 13, 2026

We are excited to announce the release of **EasyDist v1.4.1**! This minor update adds support for Go Modules, updates visual assets, and includes several UI layout and type-safety improvements.

## 🚀 New Features

### Go Modules Support
*   Added an interactive 4-step configuration wizard for managing `go.mod` files and Go module distribution.
*   Go has been successfully integrated into the Language Package Managers section on the dashboard and the sidebar.

## 🎨 UI & Design Improvements
*   **Logo Updates:** Upgraded the icons for `Go`, `Packagist`, and `vcpkg` to brand new, high-quality images.
*   **Predictable Dashboard Layout:** Restructured the dashboard's top controls to prevent the Search and Filter bars from jumping to the far right on wide/fullscreen monitors. The tabs now scroll horizontally while keeping everything perfectly left-aligned.

## 🐛 Bug Fixes & Stability
*   **Type Safety:** Fixed a TypeScript typing issue where newer platforms (`Copr`, `IzzyOnDroid`, `Obtainium`, `Go`) were missing from the `HistoryItem` type union, restoring robust history tracking for these packages.
*   **Window Bounds:** Enforced a minimum window ratio/size constraint for the desktop application to prevent UI breakage on extreme downscaling.

---


# EasyDist v1.4.0 Release Notes
**Release Date:** July 13, 2026

We are excited to announce the release of **EasyDist v1.4.0**! This update focuses on giving the app a premium, native desktop feel with an expansive layout and refined interactions.

## 🚀 New Features

### Expanded Platform Support
*   **MacPorts:** Added MacPorts as a new open-source macOS package manager, complete with a 4-step interactive configuration wizard for generating Portfiles.

### Sidebar Categories
*   **Source Control:** New sidebar section added containing GitHub, GitLab, Bitbucket, Gitea, Codeberg, SourceForge, and Hugging Face.
*   **Language Managers:** New sidebar section added containing Pip, Cargo, vcpkg, Bun, npm, Docker Hub, NuGet, and Packagist.

### App Store Expansive Layout
*   Increased the maximum width of all platform pages to create a wider, commercial "App Store" experience.
*   Removed hardcoded width constraints on wizard cards to allow them to scale beautifully on modern, wide monitors.

### Native Desktop Experience
*   Disabled global text selection across the app interface to prevent accidental highlighting, making it feel like a true native application.
*   Retained text selection capabilities where it matters: inputs, text areas, and generated code blocks.

## 🐛 Bug Fixes
*   Fixed an issue where the "Download" button was overlapping with the built-in "Copy" button in CodeBlock components.
*   Fixed a missing import error (`ExternalLink`) that caused the Obtainium page to crash.

---


# EasyDist v1.3.0 Release Notes

**Release Date:** July 13, 2026

We are excited to announce the release of **EasyDist v1.3.0**! This major update brings a completely standardized 4-step interactive wizard experience across all open-source package managers.

## 🚀 New Features

### Standardized 4-Step Wizards
*   Unified the wizard experience across all 13 open-source platforms (WinGet, Scoop, Chocolatey, Homebrew, MacPorts, F-Droid, Flatpak, Snap, Nix, AUR, Copr, IzzyOnDroid, Obtainium).
*   Introduced a standard 4-step flow: 
    1. **About**: Overview and helpful resources.
    2. **Upload Installer**: Calculate file hashes directly in the browser.
    3. **App Details**: Input package metadata.
    4. **Generate Config**: Get your manifest ready for distribution.

### Enhanced Configuration Generation
*   Added dedicated **Download** buttons directly inside all generated code blocks, allowing you to instantly save your generated manifests (`.yaml`, `.json`, etc.) to your local machine.

## 🎨 Improvements
*   Added explicit "Back" buttons to the Upload Installer / APK steps across all wizards to ensure users can easily navigate back to the About section.

---


# EasyDist v1.2.0 Release Notes

**Release Date:** December 29, 2025

We are excited to announce the release of **EasyDist v1.2.0**! This major update brings 12 new distribution platforms, interactive config wizards for open-source packages, verified pricing information, and improved navigation.

## 🚀 New Features

### New Open Source Platforms (with Wizards)
*   **Copr (Cool Other Package Repo):** Fedora's community build system for RPM packages
    *   Interactive wizard to generate `.spec` files
    *   Support for Fedora, EPEL, openSUSE, and Mageia
*   **Open Build Service (OBS):** Build packages for 20+ Linux distributions from one source
    *   Supports RPM, DEB, Arch, AppImage, and more
*   **IzzyOnDroid:** F-Droid compatible repository with faster updates
    *   Wizard generates metadata and GitLab inclusion request template
    *   Category and anti-feature selection
*   **Obtainium:** Get Android app updates directly from release pages
    *   Wizard generates `obtainium://` deep links for easy app adding
    *   JSON config generator for crowdsourced app list
*   **OpenAPK:** Curated platform for FOSS Android apps
*   **Belberi:** Alternative FOSS Android app distribution channel

### New Commercial Platforms
*   **AltStore PAL:** Alternative iOS app marketplace for EU (DMA compliant)
    *   Free distribution (Epic MegaGrant covers Apple's CTF)
    *   Patreon integration info
*   **Softonic:** One of the largest software download portals worldwide
*   **Malavida:** Spanish software download portal with global reach
*   **APKMirror:** Trusted source for verified Android APK downloads

### New Gaming Platforms
*   **Poki:** Leading online gaming platform for HTML5/web games
*   **Newgrounds:** Legendary indie gaming community since 1995

### Navigation Improvements
*   **Back Button:** Added on all platform pages for easy navigation
*   Automatically hidden on Dashboard and Settings pages

## 🎨 Improvements

### Interactive Wizards
All open-source package managers now have step-by-step wizards:
*   **Copr Wizard:** Generate RPM spec files with build configuration
*   **Obtainium Wizard:** Create app configs and deep links
*   **IzzyOnDroid Wizard:** Generate metadata and submission templates

### Verified Pricing Information
Fixed incorrect pricing across multiple platforms:
*   **Epic Games Store:** Updated from "Free" to **$100/game** submission fee
*   **Xbox:** Fixed from "$19/year" to **FREE (ID@Xbox program)**
*   **Huawei AppGallery:** Fixed from "Free" to **$150/year (Individual) / $250/year (Company)**

### Platform Logos
*   Added logos for all 12 new platforms
*   Logos stored in `/public/logos/` for easy customization

### Sidebar Updates
*   New Android category with 5 FOSS platforms
*   New Linux category includes Copr and OBS
*   Commercial category includes AltStore

## 🐛 Bug Fixes

*   **URL Corrections:**
    *   Fixed Softonic developer portal URL
    *   Fixed Malavida website URL
    *   Fixed Game Jolt website URL
    *   Fixed PlayStation developer info URL
    *   Fixed GOG partner program URL
*   **Pricing Accuracy:** Verified and corrected fees for all 25+ platforms

---


# EasyDist v1.1.0 Release Notes

**Release Date:** December 21, 2025

We are excited to announce the release of **EasyDist v1.1.0**! This update brings a major UI overhaul with platform logos, enhanced dashboard controls, and a beautiful new exit confirmation dialog.

## 🚀 New Features

### Platform Logos
*   **PNG Platform Logos:** All major platforms now display their official logos instead of generic icons throughout the application.
    *   Gaming platforms: Steam, Epic Games, Xbox, PlayStation, Nintendo, GOG, Itch.io, Game Jolt
    *   Commercial stores: Google Play, Microsoft Store, Apple App Store, Amazon Appstore, Samsung Galaxy Store, Huawei AppGallery, APKPure, Uptodown, Aptoide
    *   Open Source: Flathub, Snap, F-Droid, Nix, AUR, Homebrew, Chocolatey, Scoop, WinGet

### Dashboard Enhancements
*   **View Modes:** New dashboard view toggle with three display options:
    *   **Grid View:** Full card layout with descriptions, tags, and action buttons
    *   **List View:** Compact horizontal rows for quick scanning
    *   **Icons View:** Minimal icon-focused grid for fast visual navigation
*   **Tag Filter:** Filter platforms by one or more tags (Free, Paid, FOSS, Games, etc.)
    *   Multi-select capability with AND logic
    *   Collapsible filter panel with toggle button
    *   Badge showing active filter count
*   **Search Filter:** Real-time search across platform names, descriptions, and tags

### Custom Exit Dialog
*   **Fluent UI Exit Confirmation:** Beautiful custom dialog replacing the native OS dialog:
    *   Acrylic backdrop blur effect
    *   Smooth slide-in animations
    *   "Don't ask again" checkbox with preference persistence
    *   Consistent styling with Windows 11 design language

## 🎨 Improvements

*   **Sidebar Enhancements:**
    *   Platform logos now displayed in sidebar navigation
    *   All sidebar items sorted alphabetically by name within categories
    *   Improved visual hierarchy with platform branding
*   **Dashboard Controls:**
    *   Reorganized toolbar layout with tabs and view mode on left, filter and search on right
    *   Responsive design adapts to different screen sizes
*   **Performance Optimizations:**
    *   Memoized components for efficient re-renders
    *   Optimized image loading with Next.js Image component

## 🐛 Bug Fixes

*   Fixed various lint errors related to unused imports
*   Improved error handling for IPC communication
*   Enhanced accessibility with proper ARIA attributes

---

# EasyDist v1.0.5 Release Notes

**Release Date:** December 20, 2025

We are excited to announce the release of **EasyDist v1.0.5**! This major update brings official Microsoft Store support, comprehensive rebranding, and expanded distribution platform integrations.

## 🚀 New Features

*   **MSIX Package Support:** Added full native support for building `.msix` packages, enabling direct submission to the Microsoft Store.
    *   Includes a dedicated build pipeline to ensure full compliance with Store identity and versioning requirements.
    *   Automatic generation of all required store assets and tile logos.
*   **Commercial Store Integrations:** 
    *   Added support for **GOG** and **Game Jolt**.
    *   Full instruction guides for publishing to these new platforms.
*   **Custom Icons for Linux:** You can now specify custom icon paths when generating packages for **Flathub**, **Snap**, **F-Droid**, and **Nix**, ensuring your branding stays consistent across all Linux distributions.
*   **App Info & Donation:** Added a new "Info" section in Settings featuring developer details and a direct **Ko-fi** donation button to support the project.

## 🎨 Improvements

*   **Brand Evolution:** The application has been officially renamed to **EasyDist** (formerly FOSSdistributeLite) to better reflect its mission of simplifying software distribution for everyone.
*   **Saayan Studio:** Updated all publisher details to **Saayan Studio**.
*   **UI/UX Enhancements:**
    *   Completely revamped Sidebar animations for a smoother, glitch-free experience.
    *   Improved sidebar navigation allows categories to be manually closed for a cleaner workspace.
    *   Fixed hydration errors providing a more stable application startup.

## 🐛 Bug Fixes

*   **Uninstaller Overhaul:** Fixed critical issues where the uninstaller would leave behind cached data or user settings. The uninstaller now cleanly removes all application traces.
*   **Build System:** Resolved build scripts to support both NSIS (EXE) and MSIX workflows simultaneously without conflicts.
*   **Platform Links:** Updated and verified submission portal links for APKPure, Uptodown, and Aptoide.

---

*Thank you for using EasyDist! If you encounter any issues, please report them on our GitHub repository.*
