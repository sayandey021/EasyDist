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
import { ExternalLink, Globe, Box, CheckCircle2, DollarSign, Layers, Sparkles } from 'lucide-react';
import { PlatformLogo } from '@/components/platform-icons';

export default function FabPage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="Fab" className="h-10 w-10" />
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600">
                                Fab
                            </h1>
                            <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                                Formerly Unreal Engine Marketplace
                            </Badge>
                        </div>
                    </div>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Epic Games' unified digital marketplace for 3D environments, Unreal Engine plugins, animations, and game assets.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-primary/5 hover:bg-primary/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-primary">Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            <strong>Fab</strong> is Epic Games' next-generation unified marketplace, combining the Unreal Engine Marketplace, Sketchfab, Quixel Megascans, and ArtStation Marketplace into a single platform for digital creators.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Publishers can distribute real-time 3D assets, Unreal Engine plugins and Blueprints, Unity packages, and open formats (FBX, OBJ, glTF, USD) to millions of game developers, VFX artists, and filmmakers worldwide.
                        </p>
                        
                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">88/12 Rev Share</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Epic Games Ecosystem</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Unreal Engine 5</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Multi-Engine Compatible</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 group">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                            Official Portals
                        </CardTitle>
                        <CardDescription>Useful developer resources</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://www.fab.com" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Fab Marketplace Portal</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://dev.epicgames.com/documentation/en-us/fab/" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Fab Publishing Documentation</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://www.unrealengine.com" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Unreal Engine Developer Hub</span>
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
                            Monetization & Publishing
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="rounded-lg bg-muted/50 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <DollarSign className="h-5 w-5 text-primary" />
                                <h3 className="font-semibold">Creator-First 88/12 Revenue Split</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                <strong>Revenue Share:</strong> Creators keep <strong>88%</strong> of gross sales on Fab; Epic Games takes only 12%.<br/>
                                <strong>Licensing:</strong> Flexible licensing tiers including Standard License, Creative Commons, and multi-seat enterprise licenses.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Layers className="h-5 w-5 text-primary" />
                                Step-by-Step Publishing Process
                            </h3>
                            <ol className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
                                    <div>
                                        <p className="font-medium">Enroll as a Fab Publisher</p>
                                        <p className="text-sm text-muted-foreground">Sign in with your Epic Games account at <a href="https://www.fab.com" target="_blank" rel="noreferrer" className="underline hover:text-primary">fab.com</a> and complete tax / payout onboarding via Hyperwallet.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Package Content & Set Formats</p>
                                        <p className="text-sm text-muted-foreground">Format your assets (Unreal Engine project/plugin, Unity package, or universal 3D models like FBX/glTF/USD) with clean folder hierarchies.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Build Store Listing</p>
                                        <p className="text-sm text-muted-foreground">Upload 3D model previews, minimum 1920x1080 promotional screenshots, comprehensive technical specs, and supported engine versions.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">Submit for Moderation</p>
                                        <p className="text-sm text-muted-foreground">Epic Games verifies file integrity, licensing compliance, and technical stability before releasing your product to the marketplace.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary" />
                                Technical Requirements
                            </h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Compatible with supported Unreal Engine versions (UE 5.0+ or specified versions)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Accurate polygon counts, LODs (Levels of Detail), and PBR material setup
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    High-resolution promotional media (1920x1080) and interactive 3D viewer support
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Clean collision meshes and well-documented Blueprint / C++ nodes
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
