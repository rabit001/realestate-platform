const dns = require("dns").promises;
const net = require("net");
const PRIVATE_IP_REGEX = /^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.)/;

function ipv4ToInt(ip) {
    return ip.split(".").reduce((acc, octet) => ((acc << 8) + Number(octet)) >>> 0, 0);
}

function isPrivateOrReservedIp(ip) {
    const clean = ip.toLowerCase().replace(/^\[|\]$/g, "");
    if (net.isIPv4(clean)) {
        const num = ipv4ToInt(clean);
        const ranges = [
            [0x00000000, 0xff000000], // 0.0.0.0/8
            [0x0a000000, 0xff000000], // 10.0.0.0/8
            [0x64400000, 0xffc00000], // 100.64.0.0/10
            [0x7f000000, 0xff000000], // 127.0.0.0/8
            [0xa9fe0000, 0xffff0000], // 169.254.0.0/16
            [0xac100000, 0xfff00000], // 172.16.0.0/12
            [0xc0000000, 0xffffff00], // 192.0.0.0/24
            [0xc0000200, 0xffffff00], // 192.0.2.0/24
            [0xc0586300, 0xffffff00], // 192.88.99.0/24
            [0xc0a80000, 0xffff0000], // 192.168.0.0/16
            [0xc6120000, 0xfffe0000], // 198.18.0.0/15
            [0xc6336400, 0xffffff00], // 198.51.100.0/24
            [0xcb007100, 0xffffff00], // 203.0.113.0/24
            [0xe0000000, 0xf0000000], // 224.0.0.0/4
            [0xf0000000, 0xf0000000]  // 240.0.0.0/4
        ];
        return ranges.some(([base, mask]) => ((num & mask) >>> 0) === base);
    }

    if (
        clean === "::1" ||
        clean === "::" ||
        clean.startsWith("::ffff:") ||
        /^fe[89ab][0-9a-f]:/i.test(clean) ||
        /^f[cd][0-9a-f]{2}:/i.test(clean) ||
        /^ff[0-9a-f]{2}:/i.test(clean) ||
        /^2001:0?db8:/i.test(clean) ||
        /^0?100::/i.test(clean) ||
        /^0{0,2}64:ff9b:/i.test(clean)
    ) {
        return true;
    }
    return false;
}

async function isSafePublicHost(rawUrl) {
    if (!isSafePublicUrl(rawUrl)) return false;
    try {
        const { hostname } = new URL(rawUrl);
        const cleanHost = hostname.replace(/^\[|\]$/g, "");
        const records = await dns.lookup(cleanHost, { all: true });
        if (!records || records.length === 0) return false;
        return records.every((record) => !isPrivateOrReservedIp(record.address));
    } catch {
        return false;
    }
}

function isSafePublicUrl(rawUrl) {
    try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol !== "https:") return false;
        const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
        if (
            host === "localhost" ||
            host === "::1" ||
            host.endsWith(".local") ||
            host.endsWith(".internal") ||
            PRIVATE_IP_REGEX.test(host) ||
            /^fe80:/i.test(host) ||
            /^f[cd][0-9a-f]{2}:/i.test(host)
        ) {
            return false;
        }
        if (host.startsWith("::ffff:")) {
            return false;
        }
        return true;
    } catch {
        return false;
    }
}

async function fetchWithRetry(url, options, maxRetries = 2) {
    let lastError;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(url, {
                redirect: "error",
                ...options,
                signal: AbortSignal.timeout(10000)
            });

            if (response.status === 429 || response.status >= 500) {
                if (attempt < maxRetries) {
                    const delay = 500 * Math.pow(2, attempt);
                    await new Promise((resolve) => setTimeout(resolve, delay));
                    continue;
                }
            }

            return response;
        } catch (err) {
            lastError = err;
            if (attempt < maxRetries) {
                const delay = 500 * Math.pow(2, attempt);
                await new Promise((resolve) => setTimeout(resolve, delay));
                continue;
            }
        }
    }
    throw lastError || new Error("Request failed after retries");
}

function isRentalListing(text, query) {
    const wantsRental = /\b(rent|rental|lease|pg)\b/i.test(query);
    if (wantsRental) return false;
    return /\b(for rent|per month|\/month|monthly rent|pg for)\b/i.test(text);
}

function deduplicateResults(items) {
    const seenUrls = new Set();
    const seenKeys = new Set();
    const unique = [];

    for (const item of items) {
        const urlKey = (item.url || "").trim().toLowerCase();
        const titleLocKey = `${(item.title || "").trim().toLowerCase()}|${(item.location || "").trim().toLowerCase()}`;
        if (!urlKey || seenUrls.has(urlKey)) continue;
        if (item.title && seenKeys.has(titleLocKey)) continue;

        seenUrls.add(urlKey);
        if (item.title) seenKeys.add(titleLocKey);
        unique.push(item);
    }
    return unique;
}

async function rankWithAI({ query, scrapedPages, aiApiKey, aiModel }) {
    if (!aiApiKey || scrapedPages.length === 0) {
        return scrapedPages.map((page, index) => ({
            title: page.title || "Property Listing",
            price: null,
            location: null,
            propertyType: null,
            bedrooms: null,
            url: page.url,
            source: new URL(page.url).hostname,
            score: Math.max(50, 90 - index * 10),
            reason: "Matched search query",
            verified: false
        }));
    }

    const prompt = [
        `User query: "${query}"`,
        "Extract and rank these property pages as a JSON array.",
        "Each item must have: title, price, location, propertyType, bedrooms, url, source, score (0-100), reason.",
        "Do not invent missing fields; use null if unavailable.",
        JSON.stringify(scrapedPages.map((p) => ({
            url: p.url,
            title: p.title,
            content: (p.markdown || "").slice(0, 1200)
        })))
    ].join("\n");

    const response = await fetchWithRetry("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${aiApiKey}`
        },
        body: JSON.stringify({
            model: aiModel || "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2
        })
    });

    if (!response.ok) {
        throw new Error(`AI provider returned ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    const fallbackResults = () =>
        scrapedPages.map((page, index) => ({
            title: page.title || "Property Listing",
            price: null,
            location: null,
            propertyType: null,
            bedrooms: null,
            url: page.url,
            source: new URL(page.url).hostname,
            score: Math.max(50, 90 - index * 10),
            reason: "Matched search query",
            verified: false
        }));

    if (!jsonMatch) {
        return fallbackResults();
    }

    let parsed;
    try {
        parsed = JSON.parse(jsonMatch[0]);
        if (!Array.isArray(parsed)) {
            return fallbackResults();
        }
    } catch {
        return fallbackResults();
    }

    return parsed
        .filter((item) => item && isSafePublicUrl(item.url))
        .map((item) => ({
            title: item.title ?? null,
            price: item.price ?? null,
            location: item.location ?? null,
            propertyType: item.propertyType ?? null,
            bedrooms: item.bedrooms ?? null,
            url: item.url,
            source: item.source || new URL(item.url).hostname,
            score: Number.isFinite(item.score) ? Math.min(100, Math.max(0, item.score)) : 50,
            reason: item.reason || "Matched query",
            verified: false
        }));
}

async function searchAndScrapeProperties({ query, maxResults, firecrawlKey, aiApiKey, aiModel }) {
    const searchRes = await fetchWithRetry("https://api.firecrawl.dev/v1/search", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${firecrawlKey}`
        },
        body: JSON.stringify({
            query: `${query} property for sale`,
            limit: Math.min(maxResults, 5)
        })
    });

    if (!searchRes.ok) {
        throw new Error(`Firecrawl search failed with status ${searchRes.status}`);
    }

    const searchData = await searchRes.json();
    const candidates = (searchData.data || [])
        .filter((item) => item?.url && isSafePublicUrl(item.url))
        .filter((item) => !isRentalListing(`${item.title || ""} ${item.description || ""}`, query))
        .slice(0, maxResults);

    const scrapedPages = [];
    for (const candidate of candidates) {
        try {
            if (!(await isSafePublicHost(candidate.url))) {
                continue;
            }
            const scrapeRes = await fetchWithRetry("https://api.firecrawl.dev/v1/scrape", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${firecrawlKey}`
                },
                body: JSON.stringify({
                    url: candidate.url,
                    formats: ["markdown"]
                })
            });

            if (scrapeRes.ok) {
                const scrapeData = await scrapeRes.json();
                const markdown = scrapeData.data?.markdown || "";
                if (!isRentalListing(markdown, query)) {
                    scrapedPages.push({
                        url: candidate.url,
                        title: candidate.title || scrapeData.data?.metadata?.title || null,
                        markdown
                    });
                }
            }
        } catch {
            // Skip individual failed page scrapes
        }
    }

    const ranked = await rankWithAI({ query, scrapedPages, aiApiKey, aiModel });
    return deduplicateResults(ranked).slice(0, maxResults);
}

module.exports = {
    isSafePublicUrl,
    isSafePublicHost,
    isPrivateOrReservedIp,
    isRentalListing,
    deduplicateResults,
    searchAndScrapeProperties
};
