import { useState } from "react";
import { Search, ExternalLink, Sparkles, AlertTriangle, KeyRound } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function isSafeHttpsUrl(rawUrl) {
    try {
        return new URL(rawUrl).protocol === "https:";
    } catch {
        return false;
    }
}

function AIHub() {
    const [query, setQuery] = useState("");
    const [firecrawlKey, setFirecrawlKey] = useState("");
    const [showKeyInput, setShowKeyInput] = useState(false);
    const [results, setResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (event) => {
        event.preventDefault();
        const trimmedQuery = query.trim();
        if (!trimmedQuery) {
            setError("Please enter a property search query.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setHasSearched(true);

            const headers = {};
            if (firecrawlKey.trim()) {
                headers["x-firecrawl-key"] = firecrawlKey.trim();
            }

            const response = await api.post(
                "/ai/search",
                { query: trimmedQuery, maxResults: 5 },
                { headers }
            );

            const data = Array.isArray(response.data?.results) ? response.data.results : [];
            setResults(data);
        } catch (err) {
            if (err.response?.status === 503) {
                setError("AI Property Hub is currently disabled on the server.");
            } else {
                setError(
                    err.response?.data?.message ||
                    "Unable to complete AI property search. Please try again."
                );
            }
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d] flex flex-col">
            <Navbar />

            <main className="max-w-7xl mx-auto w-full px-6 md:px-12 py-12 flex-1">
                <div className="mb-9">
                    <p className="text-xs uppercase tracking-widest text-[#63816e] flex items-center gap-2">
                        <Sparkles size={14} />
                        Optional AI Search
                    </p>
                    <h1 className="font-serif text-4xl md:text-5xl mt-3">
                        AI Property Hub
                    </h1>
                    <p className="text-gray-600 mt-3 max-w-2xl">
                        Search external property listings and view AI-ranked matches. External results are unverified.
                    </p>
                </div>

                <form
                    onSubmit={handleSearch}
                    className="bg-white border border-[#e8eae4] rounded-xl p-5 md:p-6 mb-10 space-y-4"
                >
                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g. 2BHK flat in Pune under 80 lakhs"
                            maxLength={200}
                            className="flex-1 border border-gray-200 rounded-md px-4 py-3 text-sm"
                            required
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-[#176b55] hover:bg-[#125440] disabled:opacity-60 text-white px-6 py-3 rounded-md text-sm flex items-center justify-center gap-2"
                        >
                            <Search size={17} />
                            {loading ? "Searching..." : "Search with AI"}
                        </button>
                    </div>

                    <div>
                        <button
                            type="button"
                            onClick={() => setShowKeyInput((prev) => !prev)}
                            className="text-xs text-[#176b55] inline-flex items-center gap-1.5 hover:underline"
                        >
                            <KeyRound size={14} />
                            {showKeyInput ? "Hide Firecrawl API key" : "Use your own Firecrawl API key (optional)"}
                        </button>

                        {showKeyInput && (
                            <input
                                type="password"
                                value={firecrawlKey}
                                onChange={(e) => setFirecrawlKey(e.target.value)}
                                placeholder="Enter Firecrawl API key (sent only for this request)"
                                className="mt-3 w-full border border-gray-200 rounded-md px-4 py-2.5 text-sm"
                                autoComplete="off"
                            />
                        )}
                    </div>
                </form>

                {error && (
                    <div className="bg-white border border-red-200 rounded-lg p-5 mb-8 text-red-700 text-sm flex items-center gap-3">
                        <AlertTriangle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                {loading && (
                    <p className="py-12 text-center text-gray-500">
                        Searching and ranking external listings...
                    </p>
                )}

                {!loading && !error && hasSearched && results.length === 0 && (
                    <div className="bg-white border border-[#e8eae4] rounded-lg p-12 text-center">
                        <h2 className="font-serif text-2xl">No matching listings found</h2>
                        <p className="text-gray-500 mt-2 text-sm">
                            Try broadening your search query.
                        </p>
                    </div>
                )}

                {!loading && results.length > 0 && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {results.map((item, index) => {
                            const safeUrl = isSafeHttpsUrl(item?.url) ? item.url : null;
                            const score = typeof item?.score === "number" ? item.score : null;

                            return (
                                <article
                                    key={safeUrl || index}
                                    className="bg-white border border-[#e8eae4] rounded-lg p-5 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">
                                                Unverified External Listing
                                            </span>
                                            {score !== null && (
                                                <span className="text-xs font-semibold text-[#176b55] bg-[#edf5f0] px-2.5 py-1 rounded">
                                                    Score: {score}
                                                </span>
                                            )}
                                        </div>

                                        <h2 className="font-serif text-xl text-[#174c3d]">
                                            {item?.title || "Untitled Listing"}
                                        </h2>

                                        <p className="text-sm text-gray-500 mt-2">
                                            {item?.location || "Location unavailable"}
                                        </p>

                                        <div className="flex flex-wrap gap-3 text-xs text-gray-600 mt-4">
                                            {item?.propertyType && <span>{item.propertyType}</span>}
                                            {item?.bedrooms !== null && item?.bedrooms !== undefined && (
                                                <span>{item.bedrooms} BHK</span>
                                            )}
                                            <span>{item?.price ? `₹${item.price}` : "Price unavailable"}</span>
                                        </div>

                                        {item?.reason && (
                                            <p className="text-xs text-gray-500 mt-3 leading-5">
                                                {item.reason}
                                            </p>
                                        )}
                                    </div>

                                    <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between text-xs">
                                        <span className="text-gray-400 truncate max-w-[60%]">
                                            {item?.source || "External source"}
                                        </span>
                                        {safeUrl ? (
                                            <a
                                                href={safeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-[#176b55] font-medium inline-flex items-center gap-1 hover:underline"
                                            >
                                                View Listing
                                                <ExternalLink size={13} />
                                            </a>
                                        ) : (
                                            <span className="text-gray-400">Link unavailable</span>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default AIHub;
