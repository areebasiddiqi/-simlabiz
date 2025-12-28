import { fetchSimilarWebData } from "@/lib/api"
import { TrafficChart } from "@/components/charts/traffic-chart"
import { SourcesChart } from "@/components/charts/sources-chart"
import { SearchBar } from "@/components/search-bar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Globe, Trophy, Users, Clock, MousePointer2, AlertTriangle, CheckCircle, XCircle, Search } from "lucide-react"
import Link from "next/link"
import { AuditReport } from "@/lib/auditChecks"

interface PageProps {
    params: Promise<{ domain: string }>
}

async function getSeoAudit(domain: string): Promise<AuditReport | null> {
    try {
        const { performAudit } = await import("@/lib/auditChecks");
        return await performAudit(domain);
    } catch (error) {
        console.error("SEO Audit Error:", error);
        return null;
    }
}

export default async function AuditPage({ params }: PageProps) {
    const { domain } = await params
    const decodedDomain = decodeURIComponent(domain)

    // Parallel data fetching
    const [similarWebData, seoAudit] = await Promise.all([
        fetchSimilarWebData(decodedDomain),
        getSeoAudit(decodedDomain)
    ]);

    if (!similarWebData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-bold">Could not fetch data for {decodedDomain}</h1>
                <p className="text-muted-foreground">The domain might be invalid or the API is unavailable.</p>
                <Link href="/">
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md">Go Back</button>
                </Link>
            </div>
        )
    }

    // Transform SimilarWeb data for charts
    const trafficHistory = Object.entries(similarWebData.Traffic.Visits).map(([date, visits]) => ({
        month: new Date(date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        visits: visits
    })).sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

    const trafficSources = [
        { name: "Direct", value: similarWebData.Traffic.Sources.Direct * 100, fill: "#3b82f6" },
        { name: "Search", value: similarWebData.Traffic.Sources.Search * 100, fill: "#8b5cf6" },
        { name: "Social", value: similarWebData.Traffic.Sources.Social * 100, fill: "#ec4899" },
        { name: "Referral", value: similarWebData.Traffic.Sources.Referrals * 100, fill: "#10b981" },
        { name: "Mail", value: similarWebData.Traffic.Sources.Mail * 100, fill: "#f59e0b" },
        { name: "Paid", value: similarWebData.Traffic.Sources["Paid Referrals"] * 100, fill: "#ef4444" },
    ].filter(s => s.value > 0);

    // Transform Top Countries
    const topCountries = Object.entries(similarWebData.Traffic.TopCountryShares)
        .map(([code, share]) => ({ code, share }))
        .sort((a, b) => b.share - a.share)
        .slice(0, 5);

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Search
                    </Link>
                    <div className="w-full max-w-md mx-4">
                        <SearchBar initialValue={decodedDomain} className="h-10" />
                    </div>
                    <div className="w-20" /> {/* Spacer */}
                </div>
            </header>

            <main className="container mx-auto px-4 pt-8">
                {/* Domain Header */}
                <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                            <img
                                src={similarWebData.WebsiteDetails.Images.Favicon}
                                alt={`${decodedDomain} favicon`}
                                className="h-10 w-10 object-contain"
                            />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">{similarWebData.WebsiteDetails.Title}</h1>
                            <p className="text-muted-foreground max-w-xl line-clamp-2">{similarWebData.WebsiteDetails.Description}</p>
                            <div className="flex items-center gap-4 mt-2">
                                <a
                                    href={`https://${decodedDomain}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-primary hover:underline"
                                >
                                    Visit Website
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Screenshot */}
                    {similarWebData.WebsiteDetails.Images.Desktop && (
                        <div className="hidden lg:block relative h-32 w-56 overflow-hidden rounded-lg border shadow-md hover:scale-105 transition-transform">
                            <img
                                src={similarWebData.WebsiteDetails.Images.Desktop}
                                alt="Website Screenshot"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    )}

                    <div className="flex gap-4">
                        <div className="rounded-lg border bg-card px-4 py-2 text-center">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Global Rank</div>
                            <div className="text-xl font-bold flex items-center gap-1 justify-center">
                                <Trophy className="h-4 w-4 text-yellow-500" />
                                #{similarWebData.Rank.GlobalRank.toLocaleString()}
                            </div>
                        </div>
                        <div className="rounded-lg border bg-card px-4 py-2 text-center">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Country Rank</div>
                            <div className="text-xl font-bold">#{similarWebData.Rank.CountryRank.Rank.toLocaleString()} <span className="text-xs font-normal text-muted-foreground">({similarWebData.Rank.CountryRank.Country})</span></div>
                        </div>
                        <div className="rounded-lg border bg-card px-4 py-2 text-center">
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">Category Rank</div>
                            <div className="text-xl font-bold">#{similarWebData.Rank.CategoryRank.Rank.toLocaleString()}</div>
                        </div>
                    </div>
                </div>

                {/* Overview Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            {/* Taking the last month's visits */}
                            <div className="text-2xl font-bold">
                                {(Object.values(similarWebData.Traffic.Visits).pop()! / 1000000).toFixed(1)}M
                            </div>
                            <p className="text-xs text-muted-foreground">Last Month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
                            <MousePointer2 className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{(similarWebData.Traffic.Engagement.BounceRate * 100).toFixed(2)}%</div>
                            <p className="text-xs text-muted-foreground">Percentage of single-page visits</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pages per Visit</CardTitle>
                            <Globe className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{similarWebData.Traffic.Engagement.PagesPerVisit.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">Avg. pages viewed</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Avg Visit Duration</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{(similarWebData.Traffic.Engagement.TimeOnSite / 60).toFixed(0)}m {(similarWebData.Traffic.Engagement.TimeOnSite % 60).toFixed(0)}s</div>
                            <p className="text-xs text-muted-foreground">Avg. time on site</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Section */}
                <div className="grid gap-8 md:grid-cols-7 mb-8">
                    <TrafficChart data={trafficHistory} />
                    <SourcesChart data={trafficSources} />
                </div>

                {/* Geography & Keywords */}
                <div className="grid gap-8 md:grid-cols-2 mb-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Countries</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topCountries.map((country) => (
                                    <div key={country.code} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="text-lg font-bold text-muted-foreground w-8">{country.code}</span>
                                            <span className="font-medium">
                                                {new Intl.DisplayNames(['en'], { type: 'region' }).of(country.code) || country.code}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="h-2 w-24 rounded-full bg-secondary overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${country.share * 100}%` }}
                                                />
                                            </div>
                                            <span className="text-sm font-bold w-12 text-right">{(country.share * 100).toFixed(1)}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Top Keywords Section */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Top Keywords</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {similarWebData.SEOInsights.TopKeywords.map((keyword, i) => (
                                    <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Search className="h-4 w-4 text-muted-foreground" />
                                            <span className="font-medium">{keyword.Name}</span>
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="text-sm font-bold">{keyword.Volume.toLocaleString()}</span>
                                            <span className="text-xs text-muted-foreground">Volume</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* SEO Audit Section */}
                <div className="mb-8">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>SEO & Performance Audit</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {seoAudit ? (
                                <div className="space-y-6">
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div className="p-4 rounded-lg bg-secondary/50">
                                            <div className="text-3xl font-bold text-blue-500">{seoAudit.seoScore}</div>
                                            <div className="text-xs text-muted-foreground uppercase mt-1">SEO</div>
                                        </div>
                                        <div className="p-4 rounded-lg bg-secondary/50">
                                            <div className="text-3xl font-bold text-green-500">{seoAudit.performanceScore}</div>
                                            <div className="text-xs text-muted-foreground uppercase mt-1">Perf</div>
                                        </div>
                                        <div className="p-4 rounded-lg bg-secondary/50">
                                            <div className="text-3xl font-bold text-purple-500">{seoAudit.accessibilityScore}</div>
                                            <div className="text-xs text-muted-foreground uppercase mt-1">A11y</div>
                                        </div>
                                    </div>

                                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                                        {seoAudit.issues.length === 0 ? (
                                            <div className="flex items-center gap-2 text-green-500">
                                                <CheckCircle className="h-5 w-5" />
                                                <span>No issues found! Great job.</span>
                                            </div>
                                        ) : (
                                            seoAudit.issues.map((issue, i) => (
                                                <div key={i} className="p-3 rounded-lg border border-border bg-card/50">
                                                    <div className="flex items-start gap-3">
                                                        {issue.severity === 'high' ? (
                                                            <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                                                        ) : issue.severity === 'medium' ? (
                                                            <AlertTriangle className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                                                        ) : (
                                                            <AlertTriangle className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                                                        )}
                                                        <div>
                                                            <div className="font-medium text-sm">{issue.problem}</div>
                                                            <div className="text-xs text-muted-foreground mt-1">{issue.howToFix}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                                    <AlertTriangle className="h-8 w-8 mb-2 opacity-50" />
                                    <p>Could not run SEO audit.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    )
}
