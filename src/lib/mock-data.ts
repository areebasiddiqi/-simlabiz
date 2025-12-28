export interface TrafficData {
    month: string;
    visits: number;
}

export interface SourceData {
    name: string;
    value: number;
    fill: string;
    [key: string]: any;
}

export interface CountryData {
    country: string;
    percentage: number;
    code: string;
}

export interface CompetitorData {
    domain: string;
    affinity: number;
}

export interface AuditData {
    domain: string;
    globalRank: number;
    countryRank: number;
    categoryRank: number;
    totalVisits: string;
    bounceRate: string;
    pagesPerVisit: string;
    avgVisitDuration: string;
    trafficHistory: TrafficData[];
    trafficSources: SourceData[];
    topCountries: CountryData[];
    competitors: CompetitorData[];
}

// Simple hash function to generate deterministic numbers from a string
const hashString = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
};

// Helper to get a random number between min and max based on a seed
const seededRandom = (seed: number, min: number, max: number) => {
    const x = Math.sin(seed++) * 10000;
    const random = x - Math.floor(x);
    return Math.floor(random * (max - min + 1)) + min;
};

export const generateMockData = (domain: string): AuditData => {
    const seed = hashString(domain);

    // Generate Traffic History (Last 6 months)
    const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const trafficHistory = months.map((month, index) => ({
        month,
        visits: seededRandom(seed + index, 100000, 5000000),
    }));

    // Generate Traffic Sources
    const direct = seededRandom(seed + 10, 20, 50);
    const search = seededRandom(seed + 11, 20, 100 - direct - 10);
    const social = seededRandom(seed + 12, 1, 100 - direct - search - 5);
    const referral = 100 - direct - search - social;

    const trafficSources = [
        { name: "Direct", value: direct, fill: "#3b82f6" },
        { name: "Search", value: search, fill: "#8b5cf6" },
        { name: "Social", value: social, fill: "#ec4899" },
        { name: "Referral", value: referral, fill: "#10b981" },
    ];

    // Generate Top Countries
    const countries = [
        { country: "United States", code: "US" },
        { country: "United Kingdom", code: "GB" },
        { country: "Germany", code: "DE" },
        { country: "Japan", code: "JP" },
        { country: "Brazil", code: "BR" },
        { country: "India", code: "IN" },
        { country: "France", code: "FR" },
    ];

    // Shuffle and pick 5
    const shuffledCountries = countries.sort(() => 0.5 - Math.sin(seed));
    const topCountries = shuffledCountries.slice(0, 5).map((c, i) => ({
        ...c,
        percentage: seededRandom(seed + 20 + i, 5, 40),
    })).sort((a, b) => b.percentage - a.percentage);

    // Generate Competitors
    const competitorsList = [
        "semrush.com", "ahrefs.com", "moz.com", "spyfu.com", "similarweb.com",
        "google.com", "bing.com", "yahoo.com", "facebook.com", "twitter.com"
    ];
    const competitors = competitorsList
        .filter(c => c !== domain)
        .sort(() => 0.5 - Math.sin(seed + 30))
        .slice(0, 5)
        .map((c, i) => ({
            domain: c,
            affinity: seededRandom(seed + 40 + i, 60, 99),
        }));

    return {
        domain,
        globalRank: seededRandom(seed + 50, 1, 10000),
        countryRank: seededRandom(seed + 51, 1, 5000),
        categoryRank: seededRandom(seed + 52, 1, 100),
        totalVisits: (seededRandom(seed + 53, 500000, 10000000) / 1000000).toFixed(1) + "M",
        bounceRate: seededRandom(seed + 54, 20, 70) + "%",
        pagesPerVisit: (seededRandom(seed + 55, 150, 500) / 100).toFixed(2),
        avgVisitDuration: `00:0${seededRandom(seed + 56, 1, 9)}:${seededRandom(seed + 57, 10, 59)}`,
        trafficHistory,
        trafficSources,
        topCountries,
        competitors,
    };
};
