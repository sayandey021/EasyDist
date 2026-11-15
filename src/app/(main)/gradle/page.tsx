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
import { ExternalLink, Globe, Box, CheckCircle2, DollarSign, Layers, Terminal, Sparkles } from 'lucide-react';
import { PlatformLogo } from '@/components/platform-icons';

export default function GradlePage() {
    return (
        <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-300 ease-in-out">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                    <PlatformLogo platformName="Gradle" className="h-10 w-10" />
                    <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600">
                        Gradle
                    </h1>
                </div>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Build, automate, and publish plugins to the Gradle Plugin Portal and distribute standalone JVM applications.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-none bg-primary/5 hover:bg-primary/10 transition-colors duration-300">
                    <CardHeader>
                        <CardTitle className="text-primary">Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Gradle is the enterprise-grade build automation system of choice for Android, Spring Boot, and modern Kotlin / Java applications. Its expressive Groovy and Kotlin DSLs deliver lightning-fast incremental builds and comprehensive build-cache capabilities.
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            For distribution, Gradle powers the official <strong>Gradle Plugin Portal</strong> (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">plugins.gradle.org</code>) for sharing community build plugins, as well as native packaging via the Application plugin (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">gradle distZip</code>) and the Maven Publish plugin (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">maven-publish</code>).
                        </p>
                        
                        <div className="flex flex-wrap gap-2 pt-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Free & Open Source</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Kotlin & Groovy DSL</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Android Official Build System</Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary border border-primary/20">Gradle Plugin Portal</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 group">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                            Resources
                        </CardTitle>
                        <CardDescription>Official Gradle portals & guides</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://plugins.gradle.org" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Gradle Plugin Portal</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://docs.gradle.org/current/userguide/publishing_gradle_plugins.html" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Plugin Publishing Guide</span>
                                <ExternalLink className="h-4 w-4 shrink-0 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full justify-between hover:border-primary hover:text-primary group/btn h-auto min-h-10 py-2.5 px-3.5 whitespace-normal" asChild>
                            <a href="https://docs.gradle.org/current/userguide/publishing_maven.html" target="_blank" rel="noreferrer" className="flex items-center justify-between w-full gap-2">
                                <span className="text-left text-sm font-medium leading-snug line-clamp-2 break-words flex-1 min-w-0">Gradle Maven-Publish Docs</span>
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
                            Distribution Channels & Methods
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="rounded-lg bg-muted/50 p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <DollarSign className="h-5 w-5 text-primary" />
                                <h3 className="font-semibold">Zero Fees & Open Distribution</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                <strong>Cost:</strong> 100% Free to publish to Gradle Plugin Portal.<br/>
                                <strong>Keys & API:</strong> Create an account at plugins.gradle.org to retrieve your API key and secret for automated deployment.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Layers className="h-5 w-5 text-primary" />
                                Publishing to the Gradle Plugin Portal
                            </h3>
                            <ol className="space-y-4">
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">1</span>
                                    <div>
                                        <p className="font-medium">Create Portal Account</p>
                                        <p className="text-sm text-muted-foreground">Sign up at <a href="https://plugins.gradle.org" target="_blank" rel="noreferrer" className="underline hover:text-primary">plugins.gradle.org</a> and obtain your API key & secret from your profile.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">2</span>
                                    <div>
                                        <p className="font-medium">Apply the Plugin Publishing Plugin</p>
                                        <p className="text-sm text-muted-foreground">Add <code className="text-xs bg-muted px-1.5 py-0.5 rounded">id("com.gradle.plugin-publish") version "1.3.0"</code> to your <code className="text-xs bg-muted px-1.5 py-0.5 rounded">build.gradle.kts</code>.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">3</span>
                                    <div>
                                        <p className="font-medium">Configure Plugin Metadata</p>
                                        <p className="text-sm text-muted-foreground">Declare plugin ID, display name, description, tags, and website URL in the <code className="text-xs bg-muted px-1.5 py-0.5 rounded">gradlePlugin</code> extension block.</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">4</span>
                                    <div>
                                        <p className="font-medium">Deploy Plugin</p>
                                        <p className="text-sm text-muted-foreground">Run <code className="text-xs bg-muted px-1.5 py-0.5 rounded">./gradlew publishPlugins</code> to sign, package, and release your plugin globally.</p>
                                    </div>
                                </li>
                            </ol>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Terminal className="h-5 w-5 text-primary" />
                                Standalone Application Distribution
                            </h3>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                                Gradle can also bundle your Java / Kotlin apps with start scripts (Windows <code className="text-xs bg-muted px-1.5 py-0.5 rounded">.bat</code> and Unix shell) and all required runtime JARs:
                            </p>
                            <div className="bg-muted/70 rounded-md p-3 font-mono text-xs space-y-1">
                                <p className="text-muted-foreground"># Apply the application plugin in build.gradle.kts</p>
                                <p className="text-primary">plugins &#123; application &#125;</p>
                                <p className="text-primary">application &#123; mainClass.set("com.example.App") &#125;</p>
                                <p className="text-muted-foreground mt-2"># Build portable distribution ZIP and TAR archives</p>
                                <p className="text-foreground">./gradlew distZip distTar</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary" />
                                Requirements & Best Practices
                            </h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Always distribute the <strong>Gradle Wrapper</strong> (<code className="text-xs bg-muted px-1.5 py-0.5 rounded">gradlew</code> &amp; <code className="text-xs bg-muted px-1.5 py-0.5 rounded">gradle/wrapper/</code>) with your project
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Unique reverse-domain plugin ID (e.g., <code className="text-xs bg-muted px-1.5 py-0.5 rounded">com.mycompany.myplugin</code>)
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Accurate metadata tags and documentation URL for discovery on plugins.gradle.org
                                </li>
                                <li className="flex items-center gap-2 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                                    Automated CI/CD integration with GitHub Actions or GitLab CI
                                </li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
