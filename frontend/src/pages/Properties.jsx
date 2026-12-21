import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Properties() {
    const [searchParams] = useSearchParams();

    const [properties, setProperties] = useState([]);
    const [location, setLocation] = useState(searchParams.get("location") || "");
    const [propertyType, setPropertyType] = useState(searchParams.get("propertyType") || "");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProperties = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/properties", {
                params: {
                    location,
                    propertyType
                }
            });

            setProperties(response.data.properties || []);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load properties. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const handleSearch = (event) => {
        event.preventDefault();
        fetchProperties();
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    };

    return (
        <div className="min-h-screen bg-[#f7f7f2] text-[#24342d]">

            <Navbar />

            <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">

                <Footer />

                <div className="mb-9">
                    <p className="text-xs uppercase tracking-widest text-[#63816e]">
                        Property collection
                    </p>

                    <h1 className="font-serif text-4xl md:text-5xl mt-3">
                        Explore Properties
                    </h1>

                    <p className="text-gray-600 mt-3">
                        Find a property that matches your requirements.
                    </p>
                </div>

                <form
                    onSubmit={handleSearch}
                    className="bg-white border border-[#e8eae4] rounded-lg p-5 mb-10 grid md:grid-cols-[1fr_1fr_auto] gap-4"
                >
                    <input
                        type="text"
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                        placeholder="Search by location"
                        className="border border-gray-200 rounded-md px-4 py-3 text-sm"
                    />

                    <select
                        value={propertyType}
                        onChange={(event) => setPropertyType(event.target.value)}
                        className="border border-gray-200 rounded-md px-4 py-3 text-sm bg-white"
                    >
                        <option value="">All property types</option>
                        <option value="Apartment">Apartment</option>
                        <option value="House">House</option>
                        <option value="Villa">Villa</option>
                        <option value="Plot">Plot</option>
                        <option value="Commercial">Commercial</option>
                    </select>

                    <button
                        type="submit"
                        className="bg-[#176b55] text-white rounded-md px-7 py-3 flex items-center justify-center gap-2 text-sm"
                    >
                        <Search size={17} />
                        Search
                    </button>
                </form>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="font-serif text-2xl">
                        Available Properties
                    </h2>

                    <span className="text-sm text-gray-500">
                        {properties.length} properties found
                    </span>
                </div>

                {loading && (
                    <p className="py-12 text-center text-gray-500">
                        Loading properties...
                    </p>
                )}

                {!loading && error && (
                    <div className="bg-white border border-red-200 p-6 rounded-lg text-red-700">
                        {error}
                    </div>
                )}

                {!loading && !error && properties.length === 0 && (
                    <div className="bg-white border border-[#e8eae4] rounded-lg p-12 text-center">
                        <h3 className="font-serif text-2xl">
                            No properties found
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Try changing your search filters.
                        </p>
                    </div>
                )}

                {!loading && !error && properties.length > 0 && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {properties.map((property) => (
                            <article
                                key={property._id}
                                className="bg-white border border-[#e8eae4] rounded-lg overflow-hidden"
                            >
                                <div className="h-56 bg-[#e7eae3]">
                                    {property.images?.[0] && (
                                        <img
                                            src={property.images[0]}
                                            alt={property.title}
                                            className="w-full h-full object-cover"
                                        />
                                    )}
                                </div>

                                <div className="p-5">
                                    <p className="text-xs uppercase tracking-wider text-[#63816e]">
                                        {property.propertyType}
                                    </p>

                                    <h3 className="font-serif text-xl mt-2">
                                        {property.title}
                                    </h3>

                                    <p className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                                        <MapPin size={15} />
                                        {property.location}
                                    </p>

                                    <div className="flex flex-wrap gap-4 text-xs text-gray-500 mt-5">
                                        {property.bedrooms > 0 && (
                                            <span className="flex items-center gap-1">
                                                <BedDouble size={15} />
                                                {property.bedrooms} Beds
                                            </span>
                                        )}

                                        {property.bathrooms > 0 && (
                                            <span className="flex items-center gap-1">
                                                <Bath size={15} />
                                                {property.bathrooms} Baths
                                            </span>
                                        )}

                                        <span className="flex items-center gap-1">
                                            <Maximize size={15} />
                                            {property.area} sq.ft.
                                        </span>
                                    </div>

                                    <div className="border-t border-gray-100 mt-5 pt-4">
                                        <p className="text-lg font-semibold text-[#174c3d]">
                                            {formatPrice(property.price)}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

            </main>
        </div>
    );
}

export default Properties;
