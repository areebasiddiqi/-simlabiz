export interface SimilarWebData {
    WebsiteDetails: {
        Domain: string;
        Title: string;
        Description: string;
        Category: string;
        Images: {
            Favicon: string;
            Desktop: string;
            Smartphone: string;
        };
    };
    Traffic: {
        Visits: { [date: string]: number };
        Sources: {
            Social: number;
            "Paid Referrals": number;
            Mail: number;
            Referrals: number;
            Search: number;
            Direct: number;
        };
        Engagement: {
            BounceRate: number;
            PagesPerVisit: number;
            TimeOnSite: number;
        };
        TopCountryShares: { [countryCode: string]: number };
        IsDataFromGa: boolean;
    };
    SEOInsights: {
        TopKeywords: Array<{
            Name: string;
            EstimatedValue: number;
            Volume: number;
            CPC: number | null;
        }>;
    };
    Rank: {
        GlobalRank: number;
        CountryRank: {
            Country: string;
            Rank: number;
        };
        CategoryRank: {
            Rank: number;
            Category: string;
        };
    };
    SnapshotDate: string;
}

export async function fetchSimilarWebData(domain: string): Promise<SimilarWebData | null> {
    const url = `https://similarweb-insights.p.rapidapi.com/all-insights?domain=${domain}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '6a181d15e0mshedb64e8d7153711p1acce1jsnb5ba127c73a4',
            'x-rapidapi-host': 'similarweb-insights.p.rapidapi.com'
        },
        next: { revalidate: 3600 } // Cache for 1 hour
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`Failed to fetch SimilarWeb data: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('SimilarWeb API Error:', error);
        return null;
    }
}
