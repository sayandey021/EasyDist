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

export default function AppimagehubPage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="AppImageHub" className="h-10 w-10" />
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
                        AppImageHub
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Central directory for standalone, portable Linux AppImage distribution.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-primary/5 hover:bg-primary/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-primary">Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            AppImageHub is the official centralized catalog for AppImage applications. AppImage allows Linux developers to package an application once and run it on all major distributions (Ubuntu, Fedora, Arch, Debian, openSUSE) without installation or root rights.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            AppImages are single-file executables containing all necessary libraries and assets, providing desktop integration and optional delta-based updating.
                        </p>
                        
                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Free & Open Source</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Universal Linux</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Single File</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Zero Root Required</Badge>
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
                            <a href="https://appimage.github.io" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">AppImageHub Directory</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://docs.appimage.org" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">AppImage Official Documentation</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://github.com/AppImage/AppImageKit" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">AppImageKit Packaging Tools</span>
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
                                <h3 className="font-semibold">FOSS Infrastructure</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                <strong>Cost:</strong> 100% Free.<br/><strong>Hosting:</strong> Distributed via GitHub Releases, developer websites, or direct download links.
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
                                        <p className="font-medium">Build AppDir</p>
                                        <p className="text-sm text-muted-foreground">Compile and gather all binary executables, shared libraries (.so), and assets into an AppDir folder.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Configure Desktop Entry</p>
                                        <p className="text-sm text-muted-foreground">Include a valid .desktop file and high-resolution PNG icon in the root of the AppDir.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Generate AppImage</p>
                                        <p className="text-sm text-muted-foreground">Run appimagetool to create the final compressed, executable .AppImage bundle.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">List on AppImageHub</p>
                                        <p className="text-sm text-muted-foreground">Submit a pull request to the AppImageHub repository with your release link.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Requirements & Specifications</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Executable .AppImage compiled against baseline glibc (e.g. Ubuntu LTS)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Valid XDG .desktop file and application icon
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Embedded runtime dependencies
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    GitHub Releases or HTTPS download endpoint
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
