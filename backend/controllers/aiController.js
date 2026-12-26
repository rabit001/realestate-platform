const { searchAndScrapeProperties } = require("../services/aiHubService");

const searchPropertiesAI = async (req, res) => {
    try {
        if (process.env.ENABLE_AI_HUB !== "true") {
            return res.status(503).json({
                success: false,
                message: "AI Property Hub is currently disabled"
            });
        }

        const { query, maxResults = 5 } = req.body;

        if (!query || typeof query !== "string" || !query.trim() || query.trim().length > 200) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid search query (1-200 characters)"
            });
        }

        const limit = Number(maxResults);
        if (!Number.isInteger(limit) || limit < 1 || limit > 5) {
            return res.status(400).json({
                success: false,
                message: "maxResults must be an integer between 1 and 5"
            });
        }

        const firecrawlKey = req.headers["x-firecrawl-key"] || process.env.FIRECRAWL_API_KEY;
        if (!firecrawlKey) {
            return res.status(400).json({
                success: false,
                message: "Firecrawl API key is required"
            });
        }

        const results = await searchAndScrapeProperties({
            query: query.trim(),
            maxResults: limit,
            firecrawlKey,
            aiApiKey: process.env.AI_API_KEY,
            aiModel: process.env.AI_MODEL
        });

        res.status(200).json({
            success: true,
            count: results.length,
            results
        });
    } catch (error) {
        res.status(502).json({
            success: false,
            message: "AI property search failed"
        });
    }
};

module.exports = { searchPropertiesAI };
