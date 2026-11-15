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
import { ExternalLink, Globe, Box, CheckCircle2, DollarSign, Layers } from 'lucide-react';
import { PlatformLogo } from '@/components/platform-icons';

export default function CrazygamesPage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="CrazyGames" className="h-10 w-10" />
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
                        CrazyGames
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    High-traffic web gaming platform reaching 30+ million players with instant browser games.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-primary/5 hover:bg-primary/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-primary">Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            CrazyGames is a global web games publisher featuring casual, multiplayer, and mid-core games. Players enjoy instant access on Desktop and Mobile browsers with zero installation.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            The platform offers full monetization integration through the CrazyGames SDK, including rewarded ads, interstitials, and in-game microtransactions.
                        </p>
                        
                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Free to Submit</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Rev Share</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Web / HTML5</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Multiplayer</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 group">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                            Resources
                        </CardTitle>
                        <CardDescription>Useful developer portals</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://developer.crazygames.com" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">CrazyGames Developer Portal</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://docs.crazygames.com" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">CrazyGames SDK Documentation</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://developer.crazygames.com/documentation" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Game Submissions Guide</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <Card className="border-border/50 hover:border-primary/50 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Box className="h-5 w-5 text-primary" />
                            Features & Publishing
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="rounded-lg bg-muted/50 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <DollarSign className="h-5 w-5 text-primary" />
                                <h3 className="font-semibold">Monetization & Revenue Share</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                <strong>Ad Monetization:</strong> Competitive revenue split from banner and video ads.<br/><strong>In-Game Purchases:</strong> Microtransactions supported with high developer margins.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Layers className="h-5 w-5 text-primary" />
                                How to Publish
                            </h3>
                            <ol className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
                                    <div>
                                        <p className="font-medium">Create Developer Account</p>
                                        <p className="text-sm text-muted-foreground">Sign up at the CrazyGames Developer Portal to manage your games and analytics.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Integrate CrazyGames SDK</p>
                                        <p className="text-sm text-muted-foreground">Add the JavaScript SDK for ad events, user authentication, and game saves.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Upload HTML5 Build</p>
                                        <p className="text-sm text-muted-foreground">Upload a ZIP file containing your index.html, WebGL, or Canvas game assets.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">Submit for QA & Publishing</p>
                                        <p className="text-sm text-muted-foreground">CrazyGames QA tests performance, responsiveness, and ad behavior before going live.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Requirements & Specifications</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    HTML5 / WebGL / WebAssembly build (ZIP package)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    CrazyGames SDK integration for ads and lifecycle events
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    High-resolution game icon (512x512) and promotional banner (16:9)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Responsive support for both Desktop and Mobile browsers
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
