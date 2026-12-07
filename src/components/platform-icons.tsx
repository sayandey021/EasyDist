// Platform-specific PNG logos
// These logos are stored in /public/logos/ directory

import Image from 'next/image';
import { ShoppingBag, Github, Gitlab, Code } from 'lucide-react';

interface IconProps {
    className?: string;
}

// Map of platform names to their logo file paths
export const PlatformLogos: Record<string, string> = {
    // Gaming Platforms
    'Steam': '/logos/steam.png',
    'Epic Games Store': '/logos/epic-games.png',
    'Xbox': '/logos/xbox.png',
    'PlayStation': '/logos/playstation.png',
    'Nintendo': '/logos/nintendo.png',
    'GOG.com': '/logos/gog.png',
    'Itch.io': '/logos/itchio.png',
    'Game Jolt': '/logos/gamejolt.png',
    'Poki': '/logos/poki.png',
    'Newgrounds': '/logos/newgrounds.png',
    'Roblox': '/logos/roblox.png',
    'Humble Bundle': '/logos/humble-bundle.svg',
    'CrazyGames': '/logos/crazygames.svg',
    'YouTube Playables': '/logos/youtube-playables.svg',

    // Commercial App Stores
    'Google Play Store': '/logos/google-play.png',
    'Microsoft Store': '/logos/microsoft-store.png',
    'Apple App Store': '/logos/apple-store.png',
    'Amazon Appstore': '/logos/amazon-appstore.png',
    'Samsung Galaxy Store': '/logos/samsung-galaxy.png',
    'Huawei AppGallery': '/logos/huawei.png',
    'APKPure': '/logos/apkpure.png',
    'Uptodown': '/logos/uptodown.png',
    'Aptoide': '/logos/aptoide.png',
    'Softonic': '/logos/softonic.png',
    'Malavida': '/logos/malavida.png',
    'APKMirror': '/logos/apkmirror.png',
    'AltStore': '/logos/altstore.png',
    'OpenAPK': '/logos/openapk.png',
    'Obtainium': '/logos/obtainium.png',
    'Xiaomi GetApps': '/logos/xiaomi-getapps.svg',
    'OPPO App Market': '/logos/oppo-market.svg',
    'Vivo V-Appstore': '/logos/vivo-appstore.svg',
    'IzzyOnDroid': '/logos/izzyondroid.png',
    'Belberi': '/logos/belberi.png',
    'TapTap': '/logos/taptap.svg',
    'QooApp': '/logos/qooapp.svg',

    // Open Source / Package Managers
    'Flathub': '/logos/flathub.png',
    'Snap': '/logos/snap.png',
    'F-Droid': '/logos/fdroid.png',
    'Nix': '/logos/nix.png',
    'AUR': '/logos/aur.png',
    'Homebrew': '/logos/homebrew.png',
    'MacPorts': '/logos/macports.png',
    'Chocolatey': '/logos/chocolatey.png',
    'Scoop': '/logos/scoop.png',
    'WinGet': '/logos/winget.png',
    'Copr': '/logos/copr.png',
    'OBS': '/logos/obs.png',
    'PortableApps': '/logos/portableapps.svg',
    'AppImageHub': '/logos/appimagehub.svg',

    // Source Control
    'GitHub': '/logos/github.svg',
    'GitLab': '/logos/gitlab.svg',
    'Bitbucket': '/logos/bitbucket.svg',
    'Gitea': '/logos/gitea.svg',
    'Codeberg': '/logos/codeberg-color.svg',
    'SourceForge': '/logos/sourceforge-color.svg',
    'Launchpad': '/logos/launchpad.png',
    'Hugging Face': '/logos/huggingface-official.svg',
    'Pip': '/logos/pip-official.svg',
    'Cargo': '/logos/cargo-color.svg',
    'vcpkg': '/logos/vcpkg-logo.png',
    'Bun': '/logos/bun-official.svg',
    'npm': '/logos/npm-color.svg',
    'Docker Hub': '/logos/dockerhub-color.svg',
    'NuGet': '/logos/nuget-color.svg',
    'Packagist': '/logos/packagist.png',
    'Go': '/logos/go.png',
    'Maven': '/logos/maven.svg',
    'Maven Central': '/logos/maven.svg',
    'Gradle': '/logos/gradle.svg',
    'Maven / Gradle': '/logos/maven.svg',
    'RubyGems': '/logos/rubygems.svg',
    'CPAN': '/logos/cpan.svg',
    'Conda': '/logos/conda.svg',

    // Browser Extensions
    'Chrome Web Store': '/logos/chrome-web-store.svg',
    'Firefox Add-ons': '/logos/firefox-addons.svg',
    'Edge Add-ons': '/logos/edge-addons.svg',
    'Microsoft Edge Add-ons': '/logos/edge-addons.svg',
    'Opera Add-ons': '/logos/opera-addons.svg',
    'Safari Web Extensions': '/logos/safari-extensions.svg',
    'Greasy Fork': '/logos/greasyfork.svg',
    'OpenUserJS': '/logos/openuserjs.svg',
    'Naver Whale': '/logos/naver-whale.svg',

    // Other Marketplaces (IDE, Tools, Developer Ecosystems)
    'VS Code Marketplace': '/logos/vscode.svg',
    'JetBrains Marketplace': '/logos/jetbrains.svg',
    'Open VSX Registry': '/logos/open-vsx.svg',
    'Package Control': '/logos/package-control.svg',
    'Eclipse Marketplace': '/logos/eclipse.svg',
    'Obsidian Plugins': '/logos/obsidian.svg',
    'Raycast Store': '/logos/raycast.svg',
    'Figma Community': '/logos/figma.svg',
    'Blender Extensions': '/logos/blender.svg',
    'Unity Asset Store': '/logos/unity.svg',
    'Fab': '/logos/fab.svg',
    'Unreal Engine Marketplace': '/logos/fab.svg',
};

// Component that renders platform logo as PNG image
export function PlatformLogo({
    platformName,
    className = "h-6 w-6",
    size = 24
}: {
    platformName: string;
    className?: string;
    size?: number;
}) {
    const logoPath = PlatformLogos[platformName];

    if (logoPath) {
        return (
            <Image
                src={logoPath}
                alt={`${platformName} logo`}
                width={size}
                height={size}
                className={`${className} object-contain rounded-sm`}
                loading="lazy"
            />
        );
    }

    // Return default icon for platforms without specific logos
    return <ShoppingBag className={className} />;
}

// Helper function to get icon by platform name, returns ReactNode
export function getPlatformIcon(platformName: string, className?: string): React.ReactNode {
    const logoPath = PlatformLogos[platformName];

    if (logoPath) {
        return (
            <Image
                src={logoPath}
                alt={`${platformName} logo`}
                width={24}
                height={24}
                className={`${className || "h-6 w-6"} object-contain rounded-sm`}
                loading="lazy"
            />
        );
    }

    // Return default icon for platforms without specific logos
    return <ShoppingBag className={className || "h-6 w-6"} />;
}

// Check if a platform has a custom logo
export function hasPlatformLogo(platformName: string): boolean {
    return platformName in PlatformLogos;
}
