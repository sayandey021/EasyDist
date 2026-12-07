'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Globe, Box, CheckCircle2, DollarSign, Layers, Gamepad2 } from 'lucide-react';
import { PlatformLogo } from '@/components/platform-icons';

export default function YouTubePlayablesPage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="YouTube Playables" className="h-10 w-10" />
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">
                        YouTube Playables
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Instant HTML5 games playable directly inside YouTube on mobile and web, across 100+ countries and regions.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-red-500/5 hover:bg-red-500/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-red-500">Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Playables are interactive games and experiences published to YouTube. Players open the YouTube app or website, tap a game, and start playing instantly - no installs, downloads, or separate storefront required.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Games are built with standard web technology (WebGL / Canvas) and integrate the Playables SDK for lifecycle events, cloud saves, and ads. Developer access is currently in an early access stage, with releases submitted and reviewed through the Playables Developer Portal.
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Early Access</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Ad Revenue</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Web / HTML5</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Android / iOS</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 group">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-red-500 group-hover:scale-110 transition-transform" />
                            Resources
                        </CardTitle>
                        <CardDescription>Developer portals & documentation</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://developers.google.com/youtube/gaming/playables" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Playables Developer Site</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://developers.google.com/youtube/gaming/playables/reference/sdk" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Playables SDK Reference</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://www.youtube.com/playables_portal" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Playables Developer Portal</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://developers.google.com/youtube/gaming/playables/certification/requirements" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Certification Requirements</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <Card className="border-border/50 hover:border-red-500/50 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Box className="h-5 w-5 text-red-500" />
                            Features & Publishing
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="rounded-lg bg-muted/50 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <DollarSign className="h-5 w-5 text-red-500" />
                                <h3 className="font-semibold">Ads-Based Monetization</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                <strong>Pre-roll ads:</strong> Handled automatically by YouTube while your game loads.<br />
                                <strong>Interstitial & rewarded ads:</strong> Triggered through the Playables SDK at natural breakpoints or player opt-in.<br />
                                <strong>Revenue sharing:</strong> Currently a pilot with a select number of Playables creators, intended to align with YouTube&apos;s broader monetization programs over time.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Layers className="h-5 w-5 text-red-500" />
                                How to Publish
                            </h3>
                            <ol className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold">1</span>
                                    <div>
                                        <p className="font-medium">Request Developer Access</p>
                                        <p className="text-sm text-muted-foreground">Playables developer access is in an early access stage - submit your game or studio through the Playables interest form.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Prepare a Web Build</p>
                                        <p className="text-sm text-muted-foreground">Export your game for the web using standard WebGL or Canvas rendering - engines like Unity, Godot, Phaser, PixiJS, Cocos, Defold, Construct, and Babylon.js are supported.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Integrate the Playables SDK</p>
                                        <p className="text-sm text-muted-foreground">Wire up lifecycle events, save data, and optional interstitial or rewarded ads through the <code className="text-xs bg-muted px-1 py-0.5 rounded">ytgame</code> SDK.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">Validate with the Test Suite</p>
                                        <p className="text-sm text-muted-foreground">Run the Playables Test Suite to verify SDK integration, ads, and stability before submitting.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500 text-white text-sm font-bold">5</span>
                                    <div>
                                        <p className="font-medium">Submit for Certification</p>
                                        <p className="text-sm text-muted-foreground">Create your release in the Playables Developer Portal and pass YouTube&apos;s certification review before going live.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Gamepad2 className="h-5 w-5 text-red-500" />
                                Requirements & Specifications
                            </h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Web build using standard APIs (WebGL / Canvas / WebAssembly)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Playables SDK integration for lifecycle, saves, and ads
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Certification review covering accessibility, design, i18n / l10n, monetization, privacy & data, and trust & safety
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Graceful fallback handling when ad requests fail
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Stable performance on both mobile and desktop YouTube clients
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
