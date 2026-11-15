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
import { ExternalLink, Globe, Box, CheckCircle2, DollarSign, Sparkles, Layers, Cpu, AlertCircle } from 'lucide-react';
import { PlatformLogo } from '@/components/platform-icons';

export default function RobloxPage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="Roblox" className="h-10 w-10" />
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-neutral-200">
                        Roblox
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Build, publish, and monetize immersive 3D multiplayer experiences for over 70 million daily active users worldwide.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-red-500/5 hover:bg-red-500/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-red-500 flex items-center gap-2">
                            <Sparkles className="h-5 w-5" />
                            Overview
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Roblox is the world&apos;s leading immersive 3D creator platform. Developers use <strong>Roblox Studio</strong> and the fast, type-safe <strong>Luau</strong> language to build interactive experiences with built-in cloud hosting, real-time multiplayer matchmaking, spatial audio, and physics simulations handled automatically.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Publishing on Roblox instantly distributes your game across PC, Mac, iOS, Android, Xbox, PlayStation, and Meta Quest with single-codebase cross-play support.
                        </p>
                        
                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Free to Publish</Badge>
                            <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 border border-amber-500/20">1,000 Robux (&lt;16 Audience, Refundable)</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Cross-Platform</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Luau / Lua</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">Cloud Multiplayer</Badge>
                            <Badge variant="secondary" className="bg-red-500/10 text-red-500 border border-red-500/20">DevEx Monetization</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 group">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-red-500 group-hover:scale-110 transition-transform" />
                            Resources
                        </CardTitle>
                        <CardDescription>Official portals and developer tools</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://create.roblox.com" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Roblox Creator Hub</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://create.roblox.com/docs" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Creator Documentation</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://create.roblox.com/docs/cloud" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Open Cloud APIs</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-red-500 hover:text-red-500 group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://create.roblox.com/docs/production/monetization/developer-exchange" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">DevEx Program (Cash Out)</span>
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
                            Publishing & Monetization
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-lg bg-muted/50 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <DollarSign className="h-5 w-5 text-primary" />
                                    <h3 className="font-semibold">Monetization & DevEx</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    <strong>Publishing Fee:</strong> Free to publish experiences.
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    <strong>Under-16 Audience:</strong> 1,000 Robux fee required to reach and target players under 16 years of age (refundable).
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    <strong>Revenue Streams:</strong> In-experience Developer Products, Game Passes, Paid Access, Subscriptions, Avatar Marketplace, and Immersive Ads.
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    <strong>Developer Exchange (DevEx):</strong> Convert earned Robux into real-world fiat currency via direct bank transfer.
                                </p>
                            </div>

                            <div className="rounded-lg bg-muted/50 p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Cpu className="h-5 w-5 text-primary" />
                                    <h3 className="font-semibold">Built-in Infrastructure</h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    <strong>Zero Server Maintenance:</strong> Global cloud server hosting, low-latency replication, and dynamic scaling are handled entirely by Roblox.
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    <strong>Cross-Platform by Default:</strong> Automatically runs on Windows, macOS, iOS, Android, Xbox, PlayStation, and VR without re-compiling.
                                </p>
                            </div>
                        </div>

                        <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4">
                            <div className="flex items-center gap-2 mb-1.5 text-amber-500 font-semibold">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                Under-16 Audience Requirement: 1,000 Robux (Refundable)
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                Developers must pay a <strong>refundable fee of 1,000 Robux</strong> to distribute and make their experience discoverable to players under 16 years of age, ensuring compliance with youth safety, parental controls, and Roblox audience guidelines.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Layers className="h-5 w-5 text-red-500" />
                                How to Publish
                            </h3>
                            <ol className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
                                    <div>
                                        <p className="font-medium">Download Roblox Studio</p>
                                        <p className="text-sm text-muted-foreground">Install Roblox Studio from the Creator Hub and log in with your Roblox account.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Build your Experience</p>
                                        <p className="text-sm text-muted-foreground">Create your world, 3D assets, and game logic using Luau scripts, UI components, and the Asset Manager.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Publish to Roblox Cloud</p>
                                        <p className="text-sm text-muted-foreground">In Studio, select <code>File &gt; Publish to Roblox As...</code> to create or update your cloud-hosted place.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">Configure Creator Hub Settings & Audience</p>
                                        <p className="text-sm text-muted-foreground">Head to <code>create.roblox.com/dashboard/creations</code> to configure title, description, promotional thumbnails (1920x1080), square icon (512x512), age guidelines questionnaire, and pay the 1,000 Robux refundable fee if reaching audiences under 16.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">5</span>
                                    <div>
                                        <p className="font-medium">Set Experience to Public</p>
                                        <p className="text-sm text-muted-foreground">Toggle your experience visibility from Private to Public to make it live for global discovery.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Requirements & Assets</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    Experience Icon (Square 512x512 PNG)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    Store Thumbnails (16:9 aspect ratio, 1920x1080 recommended)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    Completed Age Recommendations questionnaire
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-amber-500" />
                                    1,000 Robux fee (refundable) required if targeting / reaching players under 16 years old
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    Compliance with Roblox Terms of Use and Community Standards
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    Verified Roblox Account & tax info for DevEx payouts
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
