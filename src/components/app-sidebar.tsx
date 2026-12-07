
'use client';

import { memo, useCallback, useEffect, useState, useRef } from 'react';
import { flushSync } from 'react-dom';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import appLogo from '../../public/icon.png';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import {
  Home,
  Package,
  Smartphone,
  Wind,
  Settings,
  Moon,
  Sun,
  History,
  Bot,
  Box,
  Star,
  Code,
  ChevronDown,
  Store,
  Apple,
  Gamepad2,
  ShoppingBag,
  Monitor,
  Github,
  Gitlab,
} from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { PlatformLogos } from '@/components/platform-icons';

// Storage key for persisting category states
const STORAGE_KEY = 'sidebar-categories-state';

// Helper to accurately match active item route avoiding partial prefix collisions (e.g. /obs vs /obsidian-plugins, /go vs /gog)
const isItemActive = (itemHref: string, pathname: string): boolean => {
  if (itemHref === '/') {
    return pathname === '/';
  }
  return pathname === itemHref || pathname.startsWith(itemHref + '/');
};

// Hook to persist category open states - defers localStorage read to avoid hydration mismatch
function useCategoryState(categoryId: string, defaultOpen: boolean, forceOpen?: boolean) {
  // Always start with defaultOpen to match server render
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen || !!forceOpen);
  const [hasMounted, setHasMounted] = useState(false);

  // Sync with localStorage after mount to avoid hydration mismatch
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const states = JSON.parse(stored);
        if (typeof states[categoryId] === 'boolean') {
          // If active item is currently inside this section, keep it open!
          if (!forceOpen) {
            setIsOpen(states[categoryId]);
          }
        }
      }
    } catch {
      // Ignore storage errors
    }
    setHasMounted(true);
  }, [categoryId, forceOpen]);

  // Keep section open if active item is inside this section
  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
    }
  }, [forceOpen]);

  // Save state to localStorage when it changes (only after mount)
  const toggleOpen = useCallback(() => {
    setIsOpen(prev => {
      const newState = !prev;
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        const states = stored ? JSON.parse(stored) : {};
        states[categoryId] = newState;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
      } catch {
        // Ignore storage errors  
      }
      return newState;
    });
  }, [categoryId]);

  return { isOpen, toggleOpen, hasMounted };
}

// Memoized menu item - supports both icon components and logo paths
const MenuItem = memo(function MenuItem({
  href,
  icon: Icon,
  logoPath,
  label,
  isActive,
}: {
  href: string;
  icon?: React.ElementType;
  logoPath?: string;
  label: string;
  isActive: boolean;
}) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={{ children: label }}
        className="transition-colors duration-150"
      >
        <Link href={href} prefetch={true} scroll={false}>
          {logoPath ? (
            <Image
              src={logoPath}
              alt={`${label} logo`}
              width={16}
              height={16}
              className="h-4 w-4 object-contain rounded-sm"
            />
          ) : Icon ? (
            <Icon className="h-4 w-4" />
          ) : null}
          <span>{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
});

// Collapsible section - simple show/hide without animations to prevent flickering
const CollapsibleSection = memo(function CollapsibleSection({
  id,
  title,
  items,
  pathname,
  defaultOpen = false,
}: {
  id: string;
  title: string;
  items: Array<{ href: string; icon?: React.ElementType; logoPath?: string; label: string }>;
  pathname: string;
  defaultOpen?: boolean;
}) {
  const hasActiveItem = items.some(item => isItemActive(item.href, pathname));

  const { isOpen, toggleOpen } = useCategoryState(
    id,
    defaultOpen || hasActiveItem,
    hasActiveItem
  );

  return (
    <SidebarGroup>
      <SidebarGroupLabel asChild>
        <button
          type="button"
          onClick={toggleOpen}
          className={cn(
            "flex w-full items-center justify-between p-2 text-sm font-medium rounded-md",
            "transition-colors duration-150",
            "hover:bg-accent hover:text-accent-foreground",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          )}
          aria-expanded={isOpen}
        >
          <span className="flex items-center gap-2">
            {title}
            {hasActiveItem && (
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            )}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground",
              isOpen ? "rotate-0" : "-rotate-90"
            )}
          />
        </button>
      </SidebarGroupLabel>

      {/* Simple show/hide - no animation to prevent flickering */}
      {isOpen && (
        <SidebarGroupContent className="ml-2 pl-2 border-l border-border/40">
          {items.map((item) => (
            <MenuItem
              key={item.href}
              href={item.href}
              icon={item.icon}
              logoPath={item.logoPath}
              label={item.label}
              isActive={isItemActive(item.href, pathname)}
            />
          ))}
        </SidebarGroupContent>
      )}
    </SidebarGroup>
  );
});

// Navigation data - sorted alphabetically by label, with logo paths
const windowsItems = [
  { href: '/chocolatey', logoPath: PlatformLogos['Chocolatey'], label: 'Chocolatey' },
  { href: '/portableapps', logoPath: PlatformLogos['PortableApps'], label: 'PortableApps' },
  { href: '/scoop', logoPath: PlatformLogos['Scoop'], label: 'Scoop' },
  { href: '/winget', logoPath: PlatformLogos['WinGet'], label: 'WinGet' },
];

const macOSItems = [
  { href: '/homebrew', logoPath: PlatformLogos['Homebrew'], label: 'Homebrew' },
  { href: '/macports', logoPath: PlatformLogos['MacPorts'], label: 'MacPorts' },
];

const linuxItems = [
  { href: '/appimagehub', logoPath: PlatformLogos['AppImageHub'], label: 'AppImageHub' },
  { href: '/aur', logoPath: PlatformLogos['AUR'], label: 'AUR' },
  { href: '/copr', logoPath: PlatformLogos['Copr'], label: 'Copr' },
  { href: '/flathub', logoPath: PlatformLogos['Flathub'], label: 'Flathub' },
  { href: '/nix', logoPath: PlatformLogos['Nix'], label: 'Nix' },
  { href: '/obs', logoPath: PlatformLogos['OBS'], label: 'Open Build Service' },
  { href: '/snap', logoPath: PlatformLogos['Snap'], label: 'Snap' },
];

const androidItems = [
  { href: '/belberi', logoPath: PlatformLogos['Belberi'], label: 'Belberi' },
  { href: '/fdroid', logoPath: PlatformLogos['F-Droid'], label: 'F-Droid' },
  { href: '/izzyondroid', logoPath: PlatformLogos['IzzyOnDroid'], label: 'IzzyOnDroid' },
  { href: '/obtainium', logoPath: PlatformLogos['Obtainium'], label: 'Obtainium' },
  { href: '/openapk', logoPath: PlatformLogos['OpenAPK'], label: 'OpenAPK' },
];

const commercialItems = [
  { href: '/altstore', logoPath: PlatformLogos['AltStore'], label: 'AltStore' },
  { href: '/amazon-appstore', logoPath: PlatformLogos['Amazon Appstore'], label: 'Amazon Appstore' },
  { href: '/apk-mirror', logoPath: PlatformLogos['APKMirror'], label: 'APKMirror' },
  { href: '/apkpure', logoPath: PlatformLogos['APKPure'], label: 'APKPure' },
  { href: '/apple-store', logoPath: PlatformLogos['Apple App Store'], label: 'Apple App Store' },
  { href: '/aptoide', logoPath: PlatformLogos['Aptoide'], label: 'Aptoide' },
  { href: '/galaxy-store', logoPath: PlatformLogos['Samsung Galaxy Store'], label: 'Galaxy Store' },
  { href: '/play-store', logoPath: PlatformLogos['Google Play Store'], label: 'Google Play Store' },
  { href: '/huawei-store', logoPath: PlatformLogos['Huawei AppGallery'], label: 'Huawei AppGallery' },
  { href: '/malavida', logoPath: PlatformLogos['Malavida'], label: 'Malavida' },
  { href: '/microsoft-store', logoPath: PlatformLogos['Microsoft Store'], label: 'Microsoft Store' },
  { href: '/oppo-market', logoPath: PlatformLogos['OPPO App Market'], label: 'OPPO App Market' },
  { href: '/qooapp', logoPath: PlatformLogos['QooApp'], label: 'QooApp' },
  { href: '/softonic', logoPath: PlatformLogos['Softonic'], label: 'Softonic' },
  { href: '/taptap', logoPath: PlatformLogos['TapTap'], label: 'TapTap' },
  { href: '/uptodown', logoPath: PlatformLogos['Uptodown'], label: 'Uptodown' },
  { href: '/vivo-appstore', logoPath: PlatformLogos['Vivo V-Appstore'], label: 'Vivo V-Appstore' },
  { href: '/xiaomi-getapps', logoPath: PlatformLogos['Xiaomi GetApps'], label: 'Xiaomi GetApps' },
];

const gamingItems = [
  { href: '/crazygames', logoPath: PlatformLogos['CrazyGames'], label: 'CrazyGames' },
  { href: '/epic-games', logoPath: PlatformLogos['Epic Games Store'], label: 'Epic Games' },
  { href: '/gamejolt', logoPath: PlatformLogos['Game Jolt'], label: 'Game Jolt' },
  { href: '/gog', logoPath: PlatformLogos['GOG.com'], label: 'GOG.com' },
  { href: '/humble-bundle', logoPath: PlatformLogos['Humble Bundle'], label: 'Humble Bundle' },
  { href: '/itch-io', logoPath: PlatformLogos['Itch.io'], label: 'Itch.io' },
  { href: '/newgrounds', logoPath: PlatformLogos['Newgrounds'], label: 'Newgrounds' },
  { href: '/nintendo', logoPath: PlatformLogos['Nintendo'], label: 'Nintendo' },
  { href: '/playstation', logoPath: PlatformLogos['PlayStation'], label: 'PlayStation' },
  { href: '/poki', logoPath: PlatformLogos['Poki'], label: 'Poki' },
  { href: '/roblox', logoPath: PlatformLogos['Roblox'], label: 'Roblox' },
  { href: '/steam', logoPath: PlatformLogos['Steam'], label: 'Steam' },
  { href: '/xbox', logoPath: PlatformLogos['Xbox'], label: 'Xbox' },
  { href: '/youtube-playables', logoPath: PlatformLogos['YouTube Playables'], label: 'YouTube Playables' },
];

const gitItems = [
  { href: '/github', logoPath: PlatformLogos['GitHub'], icon: Github, label: 'GitHub' },
  { href: '/gitlab', logoPath: PlatformLogos['GitLab'], icon: Gitlab, label: 'GitLab' },
  { href: '/bitbucket', logoPath: PlatformLogos['Bitbucket'], icon: Code, label: 'Bitbucket' },
  { href: '/gitea', logoPath: PlatformLogos['Gitea'], icon: Code, label: 'Gitea' },
  { href: '/codeberg', logoPath: PlatformLogos['Codeberg'], icon: Code, label: 'Codeberg' },
  { href: '/sourceforge', logoPath: PlatformLogos['SourceForge'], icon: Code, label: 'SourceForge' },
  { href: '/launchpad', logoPath: PlatformLogos['Launchpad'], icon: Code, label: 'Launchpad' },
  { href: '/huggingface', logoPath: PlatformLogos['Hugging Face'], icon: Code, label: 'Hugging Face' },
];

const languageManagers = [
  { href: '/pip', logoPath: PlatformLogos['Pip'], icon: Code, label: 'Pip' },
  { href: '/cargo', logoPath: PlatformLogos['Cargo'], icon: Code, label: 'Cargo' },
  { href: '/vcpkg', logoPath: PlatformLogos['vcpkg'], icon: Code, label: 'vcpkg' },
  { href: '/bun', logoPath: PlatformLogos['Bun'], icon: Code, label: 'Bun' },
  { href: '/npm', logoPath: PlatformLogos['npm'], icon: Code, label: 'npm' },
  { href: '/dockerhub', logoPath: PlatformLogos['Docker Hub'], icon: Code, label: 'Docker Hub' },
  { href: '/nuget', logoPath: PlatformLogos['NuGet'], icon: Code, label: 'NuGet' },
  { href: '/packagist', logoPath: PlatformLogos['Packagist'], icon: Code, label: 'Packagist' },
  { href: '/go', logoPath: PlatformLogos['Go'], icon: Code, label: 'Go' },
  { href: '/maven', logoPath: PlatformLogos['Maven Central'], icon: Code, label: 'Maven Central' },
  { href: '/gradle', logoPath: PlatformLogos['Gradle'], icon: Code, label: 'Gradle' },
  { href: '/rubygems', logoPath: PlatformLogos['RubyGems'], icon: Code, label: 'RubyGems' },
  { href: '/cpan', logoPath: PlatformLogos['CPAN'], icon: Code, label: 'CPAN' },
  { href: '/conda', logoPath: PlatformLogos['Conda'], icon: Code, label: 'Conda' },
];

const extensionItems = [
  { href: '/chrome-web-store', logoPath: PlatformLogos['Chrome Web Store'], label: 'Chrome Web Store' },
  { href: '/firefox-addons', logoPath: PlatformLogos['Firefox Add-ons'], label: 'Firefox Add-ons' },
  { href: '/edge-addons', logoPath: PlatformLogos['Edge Add-ons'], label: 'Edge Add-ons' },
  { href: '/opera-addons', logoPath: PlatformLogos['Opera Add-ons'], label: 'Opera Add-ons' },
  { href: '/safari-extensions', logoPath: PlatformLogos['Safari Web Extensions'], label: 'Safari Web Extensions' },
  { href: '/greasy-fork', logoPath: PlatformLogos['Greasy Fork'], label: 'Greasy Fork' },
  { href: '/openuserjs', logoPath: PlatformLogos['OpenUserJS'], label: 'OpenUserJS' },
  { href: '/naver-whale', logoPath: PlatformLogos['Naver Whale'], label: 'Naver Whale' },
];

const otherItems = [
  { href: '/blender-extensions', logoPath: PlatformLogos['Blender Extensions'], label: 'Blender Extensions' },
  { href: '/eclipse-marketplace', logoPath: PlatformLogos['Eclipse Marketplace'], label: 'Eclipse Marketplace' },
  { href: '/figma-community', logoPath: PlatformLogos['Figma Community'], label: 'Figma Community' },
  { href: '/jetbrains-marketplace', logoPath: PlatformLogos['JetBrains Marketplace'], label: 'JetBrains Marketplace' },
  { href: '/obsidian-plugins', logoPath: PlatformLogos['Obsidian Plugins'], label: 'Obsidian Plugins' },
  { href: '/open-vsx', logoPath: PlatformLogos['Open VSX Registry'], label: 'Open VSX Registry' },
  { href: '/package-control', logoPath: PlatformLogos['Package Control'], label: 'Package Control' },
  { href: '/raycast-store', logoPath: PlatformLogos['Raycast Store'], label: 'Raycast Store' },
  { href: '/unity-asset-store', logoPath: PlatformLogos['Unity Asset Store'], label: 'Unity Asset Store' },
  { href: '/fab', logoPath: PlatformLogos['Fab'], label: 'Fab' },
  { href: '/vscode-marketplace', logoPath: PlatformLogos['VS Code Marketplace'], label: 'VS Code Marketplace' },
];

// Theme toggle component
const ThemeToggle = memo(function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeChange = (newTheme: string, e: React.MouseEvent) => {
    if (!document.startViewTransition) {
      setTheme(newTheme);
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(newTheme);
      });
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];

      document.documentElement.animate(
        {
          clipPath: clipPath,
        },
        {
          duration: 500,
          easing: 'ease-in-out',
          fill: 'forwards',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-around p-2">
        <div className="h-9 w-9" />
        <div className="h-9 w-9" />
      </div>
    );
  }

  const isDark = theme === 'dark';

  return (
    <div className="p-2">
      <Button
        variant="ghost"
        onClick={(e) => handleThemeChange(isDark ? 'light' : 'dark', e)}
        className="w-full justify-start transition-colors duration-150"
        aria-label="Toggle theme"
      >
        {isDark ? (
          <>
            <Moon className="mr-2 h-5 w-5" />
            Dark Mode
          </>
        ) : (
          <>
            <Sun className="mr-2 h-5 w-5" />
            Light Mode
          </>
        )}
      </Button>
    </div>
  );
});

const AppSidebar = () => {
  const pathname = usePathname();

  // Ensure active item is smoothly kept in view without resetting scroll to top
  useEffect(() => {
    if (!pathname || pathname === '/') return;

    const timer = setTimeout(() => {
      const activeElement = document.querySelector<HTMLElement>(
        `[data-sidebar="content"] a[href="${pathname}"][data-active="true"]`
      ) || document.querySelector<HTMLElement>(
        '[data-sidebar="content"] [data-active="true"]'
      );
      if (activeElement) {
        activeElement.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Link href="/" prefetch={true} scroll={false} className="flex items-center gap-2">
            <Image
              src={appLogo}
              alt="EasyDist Logo"
              width={36}
              height={36}
              className="rounded-lg"
              priority
            />
            <h2 className="text-base font-semibold">EasyDist</h2>
          </Link>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <MenuItem
            href="/"
            icon={Home}
            label="Dashboard"
            isActive={pathname === '/'}
          />
          <MenuItem
            href="/history"
            icon={History}
            label="History"
            isActive={pathname === '/history'}
          />

          <CollapsibleSection
            id="windows"
            title="Windows"
            items={windowsItems}
            pathname={pathname}
            defaultOpen={true}
          />

          <CollapsibleSection
            id="macos"
            title="macOS"
            items={macOSItems}
            pathname={pathname}
          />

          <CollapsibleSection
            id="linux"
            title="Linux"
            items={linuxItems}
            pathname={pathname}
            defaultOpen={true}
          />

          <CollapsibleSection
            id="android"
            title="Android"
            items={androidItems}
            pathname={pathname}
          />

          <CollapsibleSection
            id="commercial"
            title="Commercial"
            items={commercialItems}
            pathname={pathname}
          />

          <CollapsibleSection
            id="gaming"
            title="Gaming"
            items={gamingItems}
            pathname={pathname}
          />

          <CollapsibleSection
            id="source-control"
            title="Source Control"
            items={gitItems}
            pathname={pathname}
          />

          <CollapsibleSection
            id="language-managers"
            title="Language Managers"
            items={languageManagers}
            pathname={pathname}
          />

          <CollapsibleSection
            id="browser-extensions"
            title="Browser Extensions"
            items={extensionItems}
            pathname={pathname}
          />

          <CollapsibleSection
            id="other"
            title="Other"
            items={otherItems}
            pathname={pathname}
          />
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <ThemeToggle />
          <MenuItem
            href="/settings"
            icon={Settings}
            label="Settings"
            isActive={isItemActive('/settings', pathname)}
          />
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
};

export default memo(AppSidebar);
