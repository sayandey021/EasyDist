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

export default function CpanPage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="CPAN" className="h-10 w-10" />
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-sky-600">
                        CPAN
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Comprehensive Perl Archive Network for distributing Perl distributions and modules.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-primary/5 hover:bg-primary/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-primary">Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            CPAN is the world's original language package archive, featuring over 200,000 open-source Perl modules across 40,000 distributions. Maintained by a dedicated global network, it sets standards for automated testing and documentation.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Authors upload distributions through PAUSE (Perl Authors Upload Server), which are indexed and mirrored across MetaCPAN.
                        </p>
                        
                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Free & Open Source</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Perl Community</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">CPAN Testers</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">MetaCPAN</Badge>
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
                            <a href="https://metacpan.org" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">MetaCPAN Exploration</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://pause.perl.org" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">PAUSE Upload Server</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://www.perl.org" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Perl Community Documentation</span>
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
                                <h3 className="font-semibold">Community Archive</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                <strong>Cost:</strong> 100% Free and non-commercial.<br/><strong>Automated QA:</strong> Distributed CPAN Testers matrix testing across OSes and Perl versions.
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
                                        <p className="font-medium">Register PAUSE ID</p>
                                        <p className="text-sm text-muted-foreground">Request an author ID on pause.perl.org and wait for administrator approval.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Package Distribution</p>
                                        <p className="text-sm text-muted-foreground">Structure distribution using ExtUtils::MakeMaker, Module::Build, or Dist::Zilla.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Include Documentation & Tests</p>
                                        <p className="text-sm text-muted-foreground">Write inline POD documentation and comprehensive .t test files.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">Upload via PAUSE</p>
                                        <p className="text-sm text-muted-foreground">Upload distribution archive (.tar.gz) through the web portal or cpan-upload tool.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4">Requirements & Specifications</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Approved PAUSE account and Author ID
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Standard Perl package structure with Makefile.PL or Build.PL
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Embedded POD (Plain Old Documentation)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    META.json / META.yml metadata
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
